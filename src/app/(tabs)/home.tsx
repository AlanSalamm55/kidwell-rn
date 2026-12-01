// 01 Home: greeting, the next visit, quick actions, vaccine status, upcoming visits.
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Logo, Welly } from '@/components/Brand';
import { Screen } from '@/components/Screen';
import { useToast } from '@/components/Toast';
import { AppText, Card, Chip, DateTile, Icon, IconButton, type IconName } from '@/components/ui';
import { colors, radius, shadowStrong, tints, type Tint } from '@/constants/theme';
import { dayInfo, findChild, findDoctor, PARENT, shortTime, TODAY } from '@/data/clinic';
import { useStore } from '@/store/visits';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}
function inDays(day: number) {
  const n = day - TODAY;
  return n <= 0 ? 'is today' : n === 1 ? 'is tomorrow' : `is in ${n} days`;
}

export default function Home() {
  const { upcoming } = useStore();
  const toast = useToast({ aboveTabBar: true });
  const next = upcoming[0];
  const rest = upcoming.slice(1, 4);
  const nextDoctor = next && findDoctor(next.doctorId);
  const nextDay = next && dayInfo(next.day);

  const quick: { label: string; icon: IconName; tint: Tint; iconColor: string; onPress: () => void }[] = [
    { label: 'Book visit', icon: 'calendar', tint: 'blue', iconColor: colors.primary, onPress: () => router.push('/doctors') },
    { label: 'Vaccines', icon: 'shield-check-outline', tint: 'green', iconColor: colors.success, onPress: () => toast.show({ text: 'All vaccines are up to date. Next: MMR booster in March.', icon: 'info' }) },
    { label: 'Messages', icon: 'message-square', tint: 'yellow', iconColor: colors.ink, onPress: () => toast.show({ text: 'Messages are not part of this demo yet.', icon: 'info' }) },
    { label: 'Records', icon: 'file-text', tint: 'pink', iconColor: colors.ink, onPress: () => toast.show({ text: 'Records are not part of this demo yet.', icon: 'info' }) },
  ];

  return (
    <View style={{ flex: 1 }}>
      <Screen title="Home" withTabBar>
        <View style={styles.top}>
          <Logo />
          <View style={styles.topRight}>
            <IconButton
              icon="bell"
              label="Notifications, 1 new"
              onPress={() =>
                toast.show({
                  text: next ? `Reminder: ${findChild(next.childId)?.name} sees ${nextDoctor?.short} on ${nextDay?.weekday} ${nextDay?.num} ${nextDay?.month} at ${next.time}.` : 'You’re all caught up.',
                  icon: 'bell',
                })
              }>
              <View style={styles.badge} />
            </IconButton>
            <Pressable accessibilityRole="button" accessibilityLabel={`Profile, ${PARENT}`} onPress={() => router.push('/profile')} style={({ pressed }) => [styles.me, pressed && { opacity: 0.7 }]}>
              <AppText variant="bodyStrong" style={{ fontSize: 18 }}>
                S
              </AppText>
            </Pressable>
          </View>
        </View>

        <AppText variant="title" accessibilityRole="header" style={{ marginTop: 20 }}>
          {greeting()}, {PARENT}
        </AppText>
        <AppText variant="body" color={colors.muted} style={{ marginTop: 2 }}>
          {next ? `${findChild(next.childId)?.name}’s check-up ${inDays(next.day)}.` : 'No visits booked yet.'}
        </AppText>

        {/* Next visit hero card */}
        <View style={styles.hero}>
          <View style={styles.heroGlow} />
          <View style={{ flex: 1, zIndex: 1 }}>
            <AppText variant="label" color="#C7D6FF" style={{ textTransform: 'uppercase' }}>
              Next visit
            </AppText>
            <AppText variant="h1" color={colors.white} style={{ marginTop: 6 }}>
              {nextDoctor ? nextDoctor.name : 'Nothing booked'}
            </AppText>
            <AppText variant="body" color="#E3EAFF" style={{ marginTop: 4 }}>
              {next && nextDay ? `${nextDay.weekday} ${nextDay.num} ${nextDay.month} · ${next.time}` : 'Book in under a minute.'}
            </AppText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={next ? 'View details' : 'Book a visit'}
              onPress={() => router.push(next ? '/visits' : '/doctors')}
              style={({ pressed }) => [styles.pill, pressed && { backgroundColor: colors.primarySoft }]}>
              <AppText variant="button" color={colors.primary} style={{ fontSize: 15 }}>
                {next ? 'View details' : 'Book a visit'}
              </AppText>
              <Icon name="chevron-right" size={18} color={colors.primary} />
            </Pressable>
          </View>
          <View style={styles.heroWelly}>
            <Welly pose="hi" width={128} />
          </View>
        </View>

        <AppText variant="h2" accessibilityRole="header" style={styles.section}>
          Quick actions
        </AppText>
        <View style={styles.quickRow}>
          {quick.map((q) => (
            <Pressable key={q.label} accessibilityRole="button" accessibilityLabel={q.label} onPress={q.onPress} style={({ pressed }) => [styles.quick, pressed && { transform: [{ scale: 0.95 }] }]}>
              <View style={[styles.quickTile, { backgroundColor: tints[q.tint] }]}>
                <Icon name={q.icon} size={24} color={q.iconColor} />
              </View>
              <AppText variant="smallStrong" style={{ fontSize: 14 }}>
                {q.label}
              </AppText>
            </Pressable>
          ))}
        </View>

        <Card style={[styles.row, { marginTop: 18, gap: 12, paddingHorizontal: 14 }]}>
          <View style={[styles.statusTile, { backgroundColor: colors.tintGreen }]}>
            <Icon name="shield-check-outline" size={22} color={colors.success} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="bodyStrong">Vaccines up to date</AppText>
            <AppText variant="small" color={colors.muted} style={{ fontSize: 13.5 }} numberOfLines={1}>
              Next: MMR booster in March
            </AppText>
          </View>
          <Chip label="On track" />
        </Card>

        <View style={[styles.sectionRow, styles.section]}>
          <AppText variant="h2" accessibilityRole="header">
            Upcoming
          </AppText>
          <Pressable accessibilityRole="link" accessibilityLabel="See all visits" onPress={() => router.push('/visits')} hitSlop={10} style={styles.seeAll}>
            <AppText variant="button" color={colors.primary} style={{ fontSize: 15 }}>
              See all
            </AppText>
          </Pressable>
        </View>
        {rest.length === 0 ? (
          <Card>
            <AppText variant="body" color={colors.muted}>
              {next ? 'No other visits booked.' : 'Your booked visits will show here.'}
            </AppText>
          </Card>
        ) : (
          <View style={{ gap: 12 }}>
            {rest.map((v) => {
              const d = findDoctor(v.doctorId)!;
              const di = dayInfo(v.day);
              return (
                <Pressable key={v.id} accessibilityRole="button" accessibilityLabel={`${d.name}, ${di.weekday} ${di.num} ${di.month} at ${v.time}`} onPress={() => router.push('/visits')}>
                  {({ pressed }) => (
                    <Card style={[styles.row, pressed && { backgroundColor: '#FAFBFF' }]}>
                      <DateTile num={di.num} month={di.month} />
                      <View style={{ flex: 1 }}>
                        <AppText variant="bodyStrong" style={{ fontSize: 17 }}>
                          {d.name}
                        </AppText>
                        <AppText variant="small" color={colors.muted} style={{ fontSize: 14 }}>
                          {d.speciality} · {di.weekday} {shortTime(v.time)}
                        </AppText>
                      </View>
                      <Icon name="chevron-right" size={20} color={colors.muted} />
                    </Card>
                  )}
                </Pressable>
              );
            })}
          </View>
        )}
      </Screen>
      {toast.node}
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  badge: { position: 'absolute', top: 11, right: 12, width: 9, height: 9, borderRadius: 5, backgroundColor: colors.error, borderWidth: 1.5, borderColor: colors.white },
  me: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.tintYellow, alignItems: 'center', justifyContent: 'center' },
  hero: {
    marginTop: 18,
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    padding: 20,
    flexDirection: 'row',
    overflow: 'hidden',
    minHeight: 180,
    ...shadowStrong,
  },
  heroGlow: { position: 'absolute', right: -60, top: -40, width: 230, height: 230, borderRadius: 115, backgroundColor: 'rgba(255,255,255,0.10)' },
  heroWelly: { position: 'absolute', right: 6, bottom: -8 },
  pill: {
    marginTop: 16,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 18,
    minHeight: 44,
  },
  section: { marginTop: 22, marginBottom: 12 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  seeAll: { minHeight: 44, justifyContent: 'center' },
  quickRow: { flexDirection: 'row', justifyContent: 'space-between' },
  quick: { alignItems: 'center', gap: 8, width: '24%' },
  quickTile: { width: 68, height: 68, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  statusTile: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});

