// Pieces shared by "Book a visit" and "Move visit": the time grid, Welly's tip,
// and the summary card with date, time and place.
import { Pressable, StyleSheet, View } from 'react-native';

import { Welly } from '@/components/Brand';
import { AppText, Avatar, Card, Chip, Icon, Label, type IconName } from '@/components/ui';
import { colors, radius, TAP } from '@/constants/theme';
import { CLINIC, dayInfo, timeRange, type Doctor } from '@/data/clinic';

export function SlotGrid({
  morning,
  afternoon,
  selected,
  onSelect,
}: {
  morning: string[];
  afternoon: string[];
  selected: string | null;
  onSelect: (t: string) => void;
}) {
  const group = (title: string, times: string[]) => (
    <View>
      <Label>{title}</Label>
      {times.length === 0 ? (
        <AppText variant="small" color={colors.muted}>
          No free times left
        </AppText>
      ) : (
        <View style={styles.slots} accessibilityRole="radiogroup" accessibilityLabel={`${title} times`}>
          {times.map((t) => {
            const on = t === selected;
            return (
              <View key={t} style={styles.slotCell}>
              <Pressable
                accessibilityRole="radio"
                accessibilityState={{ selected: on, checked: on }}
                accessibilityLabel={t}
                onPress={() => onSelect(t)}
                style={({ pressed }) => [styles.slot, on && styles.slotOn, pressed && !on && styles.slotPressed]}>
                <AppText variant="bodyStrong" color={on ? colors.white : colors.ink} style={{ fontFamily: 'PlusJakartaSans_600SemiBold' }}>
                  {t}
                </AppText>
              </Pressable>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
  return (
    <View>
      {group('Morning', morning)}
      {group('Afternoon', afternoon)}
    </View>
  );
}

export function TipCard({ text }: { text: string }) {
  return (
    <View style={styles.tip} accessible accessibilityLabel={`Tip from Welly. ${text}`}>
      <Welly pose="hi" width={64} />
      <View style={{ flex: 1 }}>
        <AppText variant="bodyStrong" style={{ fontSize: 15 }}>
          Tip from Welly
        </AppText>
        <AppText variant="small" color="#475467" style={{ fontSize: 14, lineHeight: 20 }}>
          {text}
        </AppText>
      </View>
    </View>
  );
}

function DetailRow({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View style={styles.detail}>
      <Icon name={icon} size={18} color={colors.primary} />
      <AppText variant="body">{text}</AppText>
    </View>
  );
}

// The white card on "Check and book", "You're all set!" and "Visit moved!".
export function VisitSummary({ doctor, day, time, childName, status }: { doctor: Doctor; day: number; time: string; childName?: string; status?: string }) {
  const d = dayInfo(day);
  return (
    <Card>
      <View style={styles.summaryHead}>
        <Avatar initials={doctor.initials} tint={doctor.tint} size={48} />
        <View style={{ flex: 1 }}>
          <AppText variant="bodyStrong" style={{ fontSize: 17 }}>
            {doctor.name}
          </AppText>
          <AppText variant="small" color={colors.muted} style={{ fontSize: 14 }}>
            {doctor.speciality}
            {childName ? ` · for ${childName}` : ''}
          </AppText>
        </View>
        {status ? <Chip label={status} /> : null}
      </View>
      <View style={styles.rule} />
      <DetailRow icon="calendar" text={`${d.weekdayFull}, ${d.num} ${d.monthFull}`} />
      <DetailRow icon="clock" text={timeRange(time)} />
      <DetailRow icon="map-pin" text={CLINIC} />
    </Card>
  );
}

const styles = StyleSheet.create({
  // Three equal columns, like Figma, even when a row has only one or two free times.
  slots: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 },
  slotCell: { width: '33.333%', padding: 5 },
  slot: {
    minHeight: TAP,
    height: 46,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  slotPressed: { backgroundColor: colors.primarySoft },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.tip,
    borderRadius: radius.lg,
    padding: 14,
    marginTop: 20,
  },
  summaryHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rule: { height: 1, backgroundColor: colors.line, marginVertical: 12 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 5 },
});
