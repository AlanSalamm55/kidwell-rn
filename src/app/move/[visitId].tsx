// 07 Move visit: shows the current time, pick a new one on the same day.
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { SlotGrid, TipCard } from '@/components/Booking';
import { GuardRedirect } from '@/components/Guard';
import { Header, Screen } from '@/components/Screen';
import { AppText, Button, Icon } from '@/components/ui';
import { colors, radius } from '@/constants/theme';
import { dayInfo, findDoctor } from '@/data/clinic';
import { useStore } from '@/store/visits';

export default function MoveVisit() {
  const { visitId } = useLocalSearchParams<{ visitId: string }>();
  const { findVisit, freeTimes, moveVisit } = useStore();
  const [picked, setPicked] = useState<string | null>(null);
  const visit = findVisit(visitId);
  const doctor = findDoctor(visit?.doctorId);
  if (!visit || !doctor) return <GuardRedirect to="/visits" />;

  const di = dayInfo(visit.day);
  const free = freeTimes(doctor.id, visit.day, visit.id);
  const notCurrent = (t: string) => t !== visit.time;

  const move = () => {
    if (!picked) return;
    moveVisit(visit.id, picked);
    router.replace({ pathname: '/moved/[visitId]', params: { visitId: visit.id } });
  };

  return (
    <Screen
      title="Move visit"
      header={<Header title="Move visit" fallback="/visits" />}
      cta={<Button title={picked ? `Move to ${picked}` : 'Pick a new time'} disabled={!picked} onPress={move} />}>
      <View style={styles.current} accessible accessibilityLabel={`Current time: ${di.weekday} ${di.num} ${di.month}, ${visit.time} with ${doctor.short}`}>
        <Icon name="clock" size={22} color={colors.ink} />
        <View>
          <AppText variant="small" color={colors.muted} style={{ fontSize: 14 }}>
            Current time
          </AppText>
          <AppText variant="bodyStrong" style={{ fontSize: 17 }}>
            {di.weekday} {di.num} {di.month} · {visit.time} with {doctor.short}
          </AppText>
        </View>
      </View>

      <View style={styles.rowHead}>
        <AppText variant="h2" accessibilityRole="header">
          Pick a new time
        </AppText>
        <AppText variant="body" color={colors.muted}>
          {di.weekday} {di.num} {di.month}
        </AppText>
      </View>

      <SlotGrid morning={free.morning.filter(notCurrent)} afternoon={free.afternoon.filter(notCurrent)} selected={picked} onSelect={(t) => setPicked(t === picked ? null : t)} />

      <TipCard text="Moving is free up to 2 hours before. Your reminder moves with it." />
    </Screen>
  );
}

const styles = StyleSheet.create({
  current: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.tip, borderRadius: radius.lg, padding: 16 },
  rowHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 22, marginBottom: -4 },
});
