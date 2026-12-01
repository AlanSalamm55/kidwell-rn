// 00 Welcome: Welly says hi, one clear button.
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Logo, WellyArt } from '@/components/Brand';
import { Screen } from '@/components/Screen';
import { AppText, Button } from '@/components/ui';
import { colors } from '@/constants/theme';

export default function Welcome() {
  const start = () => router.replace('/home');
  return (
    <Screen title="Welcome">
      <View style={styles.top}>
        <Logo />
      </View>
      <WellyArt pose="hi" size={290} confetti label="Welly, a bear in a doctor's headband, waving hello" />
      <AppText variant="display" center accessibilityRole="header" style={{ marginTop: 20 }}>
        Hi, I’m Welly!
      </AppText>
      <AppText variant="body" color={colors.muted} center style={styles.lead}>
        I help you book your child’s doctor in under a minute, and remind you before every visit.
      </AppText>
      <View style={{ flex: 1, minHeight: 32 }} />
      <Button title="Get started" onPress={start} />
      <Button title="I already have an account" kind="link" onPress={start} style={{ marginTop: 4 }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { alignItems: 'center', marginTop: 48, marginBottom: 12 },
  lead: { fontSize: 16, lineHeight: 24, marginTop: 10, paddingHorizontal: 8 },
});
