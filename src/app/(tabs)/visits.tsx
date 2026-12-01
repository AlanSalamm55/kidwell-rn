// 06 My visits (Upcoming / Past) and 06e the empty state.
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { WellyArt } from '@/components/Brand';
import { ConfirmSheet } from '@/components/ConfirmSheet';
import { Screen } from '@/components/Screen';
import { useToast } from '@/components/Toast';
import { AppText, Button, Card, Chip, DateTile, Icon } from '@/components/ui';
import { colors, radius, shadowStrong } from '@/constants/theme';
import { dayInfo, findChild, findDoctor, PAST_VISITS, shortTime, type Visit } from '@/data/clinic';
import { useStore } from '@/store/visits';

export default function Visits() {
  const { upcoming, cancelVisit, restoreVisit, startDraft } = useStore();
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [toCancel, setToCancel] = useState<Visit | null>(null);
  const toast = useToast({ aboveTabBar: true });

  const confirmCancel = () => {
    const v = toCancel;
    setToCancel(null);
    if (!v) return;
    cancelVisit(v.id);
    toast.show({ text: 'Visit cancelled', action: 'Undo', onAction: () => restoreVisit(v) }, 5000);
  };

  const cancelText = (v: Visit) => {
    const d = findDoctor(v.doctorId);
    const di = dayInfo(v.day);
    return `${d?.name} · ${di.weekday} ${di.num} ${di.month}, ${v.time} for ${findChild(v.childId)?.name}. Your time goes back to other families.`;
  };

  return (
    <View style={{ flex: 1 }}>
      <Screen title="My visits" withTabBar>
        <View style={styles.head}>
          <AppText variant="title" accessibilityRole="header" style={{ fontSize: 28, lineHeight: 34 }}>
            My visits
          </AppText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Book a visit"
            onPress={() => router.push('/doctors')}
            style={({ pressed }) => [styles.fab, pressed && { backgroundColor: colors.primaryDark }]}>
            <Icon name="plus" size={28} color={colors.white} />
          </Pressable>
        </View>

        <View style={styles.seg} accessibilityRole="tablist">
          {(['upcoming', 'past'] as const).map((k) => {
            const on = tab === k;
            return (
              <Pressable key={k} accessibilityRole="tab" accessibilityLabel={k === 'upcoming' ? 'Upcoming' : 'Past'} accessibilityState={{ selected: on }} onPress={() => setTab(k)} style={[styles.segBtn, on && styles.segOn]}>
                <AppText variant="button" color={on ? colors.ink : colors.muted} style={{ fontSize: 15 }}>
                  {k === 'upcoming' ? 'Upcoming' : 'Past'}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        {tab === 'past' ? (
          <View style={styles.list}>
            {PAST_VISITS.map((p) => {
              const d = findDoctor(p.doctorId)!;
              return (
                <Card key={`${p.doctorId}-${p.num}`}>
                  <View style={styles.top}>
                    <DateTile num={p.num} month={p.month} past />
                    <View style={{ flex: 1 }}>
                      <AppText variant="bodyStrong" style={{ fontSize: 17 }}>
                        {d.name}
                      </AppText>
                      <AppText variant="small" color={colors.muted} style={{ fontSize: 14 }}>
                        {p.weekday} {shortTime(p.time)} · for {findChild(p.childId)?.name}
                      </AppText>
                    </View>
                    <Chip label="Done" tone="neutral" />
                  </View>
                  <Button
                    title="Book again"
                    kind="soft"
                    small
                    style={{ marginTop: 14 }}
                    onPress={() => {
                      startDraft(d.id, d.firstFreeDay);
                      router.push({ pathname: '/book/[doctorId]', params: { doctorId: d.id } });
                    }}
                  />
                </Card>
              );
            })}
          </View>
        ) : upcoming.length === 0 ? (
          <View style={styles.empty}>
            <WellyArt pose="empty" size={210} label="Welly holding an empty clipboard" />
            <AppText variant="h1" center accessibilityRole="header" style={{ marginTop: 12 }}>
              No visits yet
            </AppText>
            <AppText variant="body" color={colors.muted} center style={{ fontSize: 16, lineHeight: 24, marginTop: 8, marginBottom: 22 }}>
              When you book a visit, it shows up here. Booking takes under a minute.
            </AppText>
            <Button title="Book a visit" onPress={() => router.push('/doctors')} style={{ alignSelf: 'stretch' }} />
          </View>
        ) : (
          <View style={styles.list}>
            {upcoming.map((v) => {
              const d = findDoctor(v.doctorId)!;
              const di = dayInfo(v.day);
              const when = `${d.name} on ${di.weekday} ${di.num} ${di.month}`;
              return (
                <Card key={v.id}>
                  <View style={styles.top}>
                    <DateTile num={di.num} month={di.month} />
                    <View style={{ flex: 1 }}>
                      <AppText variant="bodyStrong" style={{ fontSize: 17 }}>
                        {d.name}
                      </AppText>
                      <AppText variant="small" color={colors.muted} style={{ fontSize: 14 }}>
                        {di.weekday} {shortTime(v.time)} · for {findChild(v.childId)?.name}
                      </AppText>
                    </View>
                    <Chip label="Confirmed" />
                  </View>
                  <View style={styles.actions}>
                    <Button
                      title="Move"
                      kind="soft"
                      small
                      style={{ flex: 1 }}
                      accessibilityLabel={`Move visit with ${when}`}
                      onPress={() => router.push({ pathname: '/move/[visitId]', params: { visitId: v.id } })}
                    />
                    <Button title="Cancel" kind="secondary" small textColor={colors.ink} style={{ flex: 1 }} accessibilityLabel={`Cancel visit with ${when}`} onPress={() => setToCancel(v)} />
                  </View>
                </Card>
              );
            })}
          </View>
        )}
      </Screen>
      {toast.node}
      <ConfirmSheet
        visible={!!toCancel}
        title="Cancel this visit?"
        message={toCancel ? cancelText(toCancel) : ''}
        confirmLabel="Yes, cancel visit"
        cancelLabel="Keep visit"
        onConfirm={confirmCancel}
        onClose={() => setToCancel(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, marginBottom: 18 },
  fab: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', ...shadowStrong },
  seg: { flexDirection: 'row', backgroundColor: '#EEF0F3', borderRadius: radius.md, padding: 4, marginBottom: 18 },
  segBtn: { flex: 1, minHeight: 44, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  segOn: { backgroundColor: colors.white, shadowColor: '#101828', shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 1 }, elevation: 1 },
  list: { gap: 16 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 14 },
  empty: { alignItems: 'center', paddingTop: 30 },
});
