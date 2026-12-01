// Profile: who is signed in, the children, the clinic, and a "Reset demo" button.
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { useToast } from '@/components/Toast';
import { AppText, Avatar, Button, Card, Icon, Label, type IconName } from '@/components/ui';
import { colors, tints, type Tint } from '@/constants/theme';
import { CHILDREN, CLINIC, PARENT } from '@/data/clinic';
import { useStore } from '@/store/visits';

function Row({ tint, icon, initial, title, sub, last }: { tint: Tint; icon?: IconName; initial?: string; title: string; sub: string; last?: boolean }) {
  return (
    <View style={[styles.row, !last && styles.rowLine]}>
      <View style={[styles.tile, { backgroundColor: tints[tint] }]}>
        {icon ? <Icon name={icon} size={20} color={colors.primary} /> : <AppText variant="bodyStrong">{initial}</AppText>}
      </View>
      <View style={{ flex: 1 }}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText variant="small" color={colors.muted} style={{ fontSize: 14 }}>
          {sub}
        </AppText>
      </View>
    </View>
  );
}

export default function Profile() {
  const { phone, reset } = useStore();
  const toast = useToast({ aboveTabBar: true });
  return (
    <View style={{ flex: 1 }}>
      <Screen title="Profile" withTabBar>
        <AppText variant="title" accessibilityRole="header" style={{ fontSize: 28, lineHeight: 34, marginTop: 8, marginBottom: 18 }}>
          Profile
        </AppText>
        <Card style={styles.me}>
          <Avatar initials="S" tint="yellow" size={56} />
          <View style={{ flex: 1 }}>
            <AppText variant="bodyStrong" style={{ fontSize: 17 }}>
              {PARENT}
            </AppText>
            <AppText variant="small" color={colors.muted} style={{ fontSize: 14 }}>
              Parent · {phone}
            </AppText>
          </View>
        </Card>

        <Label>Children</Label>
        <Card style={{ paddingVertical: 4 }}>
          {CHILDREN.map((c, i) => (
            <Row key={c.id} tint={c.tint} initial={c.initial} title={c.name} sub={c.age} last={i === CHILDREN.length - 1} />
          ))}
        </Card>

        <Label>Clinic</Label>
        <Card style={{ paddingVertical: 4 }}>
          <Row tint="blue" icon="map-pin" title={CLINIC} sub="Open Sat to Thu, 8:00 to 18:00" />
          <Row tint="yellow" icon="bell" title="Reminders" sub="The day before each visit" last />
        </Card>

        <View style={{ gap: 4, marginTop: 24 }}>
          <Button
            title="Reset demo"
            kind="secondary"
            icon="rotate-ccw"
            onPress={() => {
              reset();
              toast.show({ text: 'Demo reset: sample visits are back' });
            }}
          />
          <Button title="Show welcome screen" kind="link" onPress={() => router.replace('/')} />
        </View>
        <AppText variant="small" color={colors.muted} center style={{ marginTop: 8 }}>
          kidwell · CSE304 example app. Sample data only; nothing is sent anywhere.
        </AppText>
      </Screen>
      {toast.node}
    </View>
  );
}

const styles = StyleSheet.create({
  me: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 },
  rowLine: { borderBottomWidth: 1, borderBottomColor: colors.line },
  tile: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
