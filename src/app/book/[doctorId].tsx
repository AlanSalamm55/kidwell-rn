// 03 Book a visit: pick a day, then a time. The button stays disabled until a time is picked.
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SlotGrid, TipCard } from '@/components/Booking';
import { GuardRedirect } from '@/components/Guard';
import { Header, Screen } from '@/components/Screen';
import { AppText, Avatar, Button, Card, Rating } from '@/components/ui';
import { colors, radius, shadowStrong } from '@/constants/theme';
import { dayInfo, findChild, findDoctor, MONTH_LABEL, TODAY, WEEK } from '@/data/clinic';
import { useStore } from '@/store/visits';

export default function BookVisit() {
  const { doctorId } = useLocalSearchParams<{ doctorId: string }>();
  const doctor = findDoctor(doctorId);
  const { draft, startDraft, updateDraft, freeTimes, freeCount } = useStore();

  // Opened from a link or a refresh: start a booking for this doctor.
  useEffect(() => {
    if (doctor && draft?.doctorId !== doctor.id) startDraft(doctor.id, doctor.firstFreeDay);
  }, [doctor, draft?.doctorId, startDraft]);

  if (!doctor) return <GuardRedirect to="/doctors" />;
  if (!draft || draft.doctorId !== doctor.id) return null;

  const free = freeTimes(doctor.id, draft.day);
  const allFree = [...free.morning, ...free.afternoon];
  const time = draft.time && allFree.includes(draft.time) ? draft.time : null;
  const child = findChild(draft.childId);

  return (
    <Screen
      title="Book a visit"
      header={<Header title="Book a visit" fallback="/doctors" />}
      cta={
        <Button
          title={time ? `Book ${time}` : 'Pick a time to book'}
          disabled={!time}
          onPress={() => router.push('/confirm')}
          accessibilityHint={time ? undefined : 'Pick a time first'}
        />
      }>
      <Card style={styles.doc}>
        <Avatar initials={doctor.initials} tint={doctor.tint} size={56} />
        <View style={{ flex: 1, gap: 1 }}>
          <AppText variant="bodyStrong" style={{ fontSize: 17 }}>
            {doctor.name}
          </AppText>
          <AppText variant="small" color={colors.muted} style={{ fontSize: 14 }}>
            {doctor.speciality}
          </AppText>
          <Rating rating={doctor.rating} reviews={doctor.reviews} />
        </View>
      </Card>

      <View style={styles.rowHead}>
        <AppText variant="h2" accessibilityRole="header">
          Pick a day
        </AppText>
        <AppText variant="body" color={colors.muted}>
          {MONTH_LABEL}
        </AppText>
      </View>

      <View style={styles.days}>
        {WEEK.map((day) => {
          const d = dayInfo(day);
          const n = freeCount(doctor.id, day);
          const on = day === draft.day;
          const off = n === 0;
          const why = day < TODAY ? 'past' : off ? 'fully booked' : `${n} free times`;
          return (
            <Pressable
              key={day}
              disabled={off}
              accessibilityRole="button"
              accessibilityState={{ selected: on, disabled: off }}
              accessibilityLabel={`${d.weekdayFull} ${d.num} ${d.monthFull}, ${why}`}
              onPress={() => updateDraft({ day, time: null })}
              style={({ pressed }) => [styles.day, on && styles.dayOn, off && styles.dayOff, pressed && !on && { backgroundColor: colors.primarySoft }]}>
              <AppText variant="small" color={on ? '#DCE6FF' : off ? '#98A2B3' : colors.muted} style={{ fontSize: 14 }}>
                {d.weekday}
              </AppText>
              <AppText variant="h1" color={on ? colors.white : off ? '#98A2B3' : colors.ink} style={{ fontSize: 22, lineHeight: 28 }}>
                {d.num}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <SlotGrid morning={free.morning} afternoon={free.afternoon} selected={time} onSelect={(t) => updateDraft({ time: t === time ? null : t })} />

      <TipCard text={`Mornings are quieter, so you wait less. Bring ${child?.name ?? 'your child'}’s vaccine card.`} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  doc: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 18 },
  rowHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 22, marginBottom: 12 },
  days: { flexDirection: 'row', gap: 8 },
  day: {
    flex: 1,
    height: 66,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayOn: { backgroundColor: colors.primary, borderColor: colors.primary, ...shadowStrong },
  dayOff: { backgroundColor: '#F9FAFB', borderColor: colors.line },
});
