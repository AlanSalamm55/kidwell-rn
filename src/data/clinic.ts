// Demo data for kidwell. Nothing is sent anywhere.
// The calendar follows the Figma screens: the week of Mon 20 to Fri 24 October 2026.
// "Today" in the demo is Tue 21 October, so Lara's Thu 23 check-up is "in 2 days".
import type { Tint } from '@/constants/theme';

export const TODAY = 21;
export const WEEK = [20, 21, 22, 23, 24];
export const MONTH_LABEL = 'October 2026';
export const CLINIC = 'kidwell Clinic, Erbil';
export const PARENT = 'Sara';

export const MORNING = ['08:30', '10:00', '11:30', '12:15'];
export const AFTERNOON = ['14:00', '15:15', '16:45'];

export type Category = 'children' | 'family' | 'skin';

export type Doctor = {
  id: string;
  name: string;
  short: string;
  initials: string;
  tint: Tint;
  speciality: string;
  category: Category;
  rating: number;
  reviews: number;
  note?: string;
  recent?: boolean;
  firstFreeDay: number; // first day in the week with free times
  keywords: string;
};

export const DOCTORS: Doctor[] = [
  { id: 'ra', name: 'Dr. Rana Ali', short: 'Dr. Rana', initials: 'RA', tint: 'blue', speciality: 'Paediatrician', category: 'children', rating: 4.9, reviews: 120, note: 'seen in June', recent: true, firstFreeDay: 21, keywords: 'children kids child paediatrician pediatrician' },
  { id: 'ak', name: 'Dr. Ahmed Karim', short: 'Dr. Ahmed', initials: 'AK', tint: 'yellow', speciality: 'Family doctor', category: 'family', rating: 4.8, reviews: 86, firstFreeDay: 22, keywords: 'family gp general' },
  { id: 'la', name: 'Dr. Lana Aziz', short: 'Dr. Lana', initials: 'LA', tint: 'pink', speciality: 'Paediatrician', category: 'children', rating: 4.9, reviews: 64, firstFreeDay: 23, keywords: 'children kids child paediatrician pediatrician' },
  { id: 'ks', name: 'Dr. Karim Saleh', short: 'Dr. Karim', initials: 'KS', tint: 'green', speciality: 'Dermatologist', category: 'skin', rating: 4.7, reviews: 51, firstFreeDay: 24, keywords: 'skin dermatologist rash eczema' },
];

// Times other families already booked, so the grids look real. Key: doctor-day.
export const TAKEN: Record<string, string[]> = {
  'ra-21': ['08:30', '12:15'],
  'ra-22': ['11:30'],
  'ra-23': ['12:15'],
  'ra-24': ['14:00', '16:45'],
  'ak-23': ['08:30', '15:15'],
  'ak-24': ['12:15'],
  'la-23': ['12:15', '16:45'],
  'la-24': ['10:00'],
  'ks-24': ['08:30', '11:30'],
};

export type Child = { id: string; name: string; initial: string; tint: Tint; age: string };
export const CHILDREN: Child[] = [
  { id: 'lara', name: 'Lara', initial: 'L', tint: 'pink', age: '6 years' },
  { id: 'adam', name: 'Adam', initial: 'A', tint: 'yellow', age: '3 years' },
];

export type Visit = {
  id: string;
  doctorId: string;
  day: number; // day number counted from 1 October (32 = 1 Nov)
  time: string;
  childId: string;
  remind: boolean;
  reason?: string;
  movedFrom?: string;
};

// The demo starts with one visit (Adam, 3 Nov). Task 1 adds Lara's visit with Dr. Rana,
// which then becomes the "Next visit" on Home, exactly like the Figma Home frame.
export const START_VISITS: Visit[] = [
  { id: 'v1', doctorId: 'ak', day: 34, time: '09:30', childId: 'adam', remind: true },
];

export type PastVisit = { doctorId: string; num: number; month: string; weekday: string; time: string; childId: string };
export const PAST_VISITS: PastVisit[] = [
  { doctorId: 'ra', num: 12, month: 'Jun', weekday: 'Fri', time: '11:30', childId: 'lara' },
  { doctorId: 'la', num: 2, month: 'Sep', weekday: 'Tue', time: '16:45', childId: 'adam' },
];

// ---------- small helpers ----------
const WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WD_FULL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const findDoctor = (id?: string) => DOCTORS.find((d) => d.id === id);
export const findChild = (id?: string) => CHILDREN.find((c) => c.id === id);

export function dayInfo(day: number) {
  const w = (((day - 20) % 7) + 7) % 7; // 20 Oct 2026 is a Monday
  const nov = day > 31;
  return {
    num: nov ? day - 31 : day,
    month: nov ? 'Nov' : 'Oct',
    monthFull: nov ? 'November' : 'October',
    weekday: WD[w],
    weekdayFull: WD_FULL[w],
  };
}

export function addMinutes(t: string, m: number) {
  const [h, mm] = t.split(':').map(Number);
  const total = h * 60 + mm + m;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}
export const timeRange = (t: string) => `${t} - ${addMinutes(t, 20)}`;
export const shortTime = (t: string) => t.replace(/^0/, '');

// Phone rule from the Figma error state: 11 digits starting with 07.
export const phoneDigits = (s: string) => s.replace(/[\s\-().]/g, '');
export const isValidPhone = (s: string) => /^07\d{9}$/.test(phoneDigits(s));
