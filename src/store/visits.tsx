// One small store for the whole app, built with React context.
// It holds the visits, the booking in progress (the "draft") and the parent's phone.
// On the web it is saved to localStorage so a page refresh keeps your visits.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Platform } from 'react-native';

import { AFTERNOON, dayInfo, findDoctor, MORNING, START_VISITS, TAKEN, TODAY, WEEK, type Visit } from '@/data/clinic';

export type Draft = {
  doctorId: string;
  day: number;
  time: string | null;
  childId: string;
  reason: string;
  remind: boolean;
};

type State = { visits: Visit[]; seq: number; phone: string; draft: Draft | null };

const START: State = { visits: START_VISITS, seq: 2, phone: '0750 123 4567', draft: null };
const STORAGE_KEY = 'kidwell-rn-v1';

function loadSaved(): State {
  if (Platform.OS !== 'web') return START;
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
    if (!raw) return START;
    const saved = JSON.parse(raw) as Partial<State>;
    return { ...START, ...saved, visits: Array.isArray(saved.visits) ? saved.visits : START.visits };
  } catch {
    return START; // storage blocked or broken: start fresh
  }
}

function useStoreValue() {
  const [state, setState] = useState<State>(loadSaved);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  const upcoming = [...state.visits].sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));

  // Free times for a doctor on a day: all times minus ones other families took,
  // minus your own visits with that doctor. `ignoreVisitId` lets Move skip the visit being moved.
  function freeTimes(doctorId: string, day: number, ignoreVisitId?: string) {
    const taken = new Set(TAKEN[`${doctorId}-${day}`] ?? []);
    state.visits.forEach((v) => {
      if (v.doctorId === doctorId && v.day === day && v.id !== ignoreVisitId) taken.add(v.time);
    });
    return { morning: MORNING.filter((t) => !taken.has(t)), afternoon: AFTERNOON.filter((t) => !taken.has(t)) };
  }

  // How many times are free that day (0 for past days and days before the doctor has room).
  function freeCount(doctorId: string, day: number) {
    const doctor = findDoctor(doctorId);
    if (!doctor || day < TODAY || day < doctor.firstFreeDay) return 0;
    const f = freeTimes(doctorId, day);
    return f.morning.length + f.afternoon.length;
  }

  // "Today", "Tomorrow", "Thu" ... for the green chip on Choose a doctor.
  function nextFreeLabel(doctorId: string) {
    const day = WEEK.find((d) => freeCount(doctorId, d) > 0);
    if (day === undefined) return 'Next week';
    if (day === TODAY) return 'Today';
    if (day === TODAY + 1) return 'Tomorrow';
    return dayInfo(day).weekday;
  }

  return {
    ...state,
    upcoming,
    freeTimes,
    freeCount,
    nextFreeLabel,
    findVisit: (id?: string) => state.visits.find((v) => v.id === id),

    startDraft(doctorId: string, firstFreeDay: number) {
      setState((s) => {
        if (s.draft?.doctorId === doctorId) return s;
        const day = Math.max(23, firstFreeDay); // open on Thu 23, like the Figma frame
        return { ...s, draft: { doctorId, day, time: null, childId: 'lara', reason: '', remind: true } };
      });
    },
    updateDraft(patch: Partial<Draft>) {
      setState((s) => (s.draft ? { ...s, draft: { ...s.draft, ...patch } } : s));
    },
    setPhone(phone: string) {
      setState((s) => ({ ...s, phone }));
    },
    // Turns the draft into a real visit and returns its id.
    confirmDraft(): string | null {
      const d = state.draft;
      if (!d || !d.time) return null;
      const id = `v${state.seq}`;
      const visit: Visit = { id, doctorId: d.doctorId, day: d.day, time: d.time, childId: d.childId, remind: d.remind, reason: d.reason };
      setState((s) => ({ ...s, visits: [...s.visits, visit], seq: s.seq + 1, draft: null }));
      return id;
    },
    moveVisit(id: string, time: string) {
      setState((s) => ({ ...s, visits: s.visits.map((v) => (v.id === id ? { ...v, movedFrom: v.time, time } : v)) }));
    },
    cancelVisit(id: string) {
      setState((s) => ({ ...s, visits: s.visits.filter((v) => v.id !== id) }));
    },
    restoreVisit(visit: Visit) {
      setState((s) => ({ ...s, visits: [...s.visits, visit] }));
    },
    reset() {
      setState(START);
    },
  };
}

type Store = ReturnType<typeof useStoreValue>;
const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const store = useStoreValue();
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used inside <StoreProvider>');
  return store;
}
