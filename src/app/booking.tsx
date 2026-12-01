// 05l Booking: a short loading state while the visit is "saved" (1.5 s), then the success screen.
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { WellyArt } from '@/components/Brand';
import { GuardRedirect } from '@/components/Guard';
import { Screen } from '@/components/Screen';
import { AppText } from '@/components/ui';
import { colors } from '@/constants/theme';
import { findDoctor } from '@/data/clinic';
import { useStore } from '@/store/visits';

export default function Booking() {
  const { draft, confirmDraft } = useStore();
  // Remember the draft we started with: confirmDraft() clears it, and we must not redirect then.
  const [startDraft] = useState(draft);
  const done = useRef(false);

  useEffect(() => {
    if (!startDraft?.time) return;
    const timer = setTimeout(() => {
      if (done.current) return;
      done.current = true;
      const id = confirmDraft();
      if (id) router.replace({ pathname: '/booked/[visitId]', params: { visitId: id } });
    }, 1500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!startDraft?.time) return <GuardRedirect to="/home" />;
  const doctor = findDoctor(startDraft.doctorId);

  return (
    <Screen title="Booking your visit" centered>
      <View accessibilityLiveRegion="polite" aria-busy style={{ alignItems: 'center' }}>
        <View>
          <WellyArt pose="think" size={240} label="Welly is thinking" />
          <View style={styles.dots}>
            <View style={[styles.dot, { width: 8, height: 8, opacity: 0.6 }]} />
            <View style={[styles.dot, { width: 9, height: 9, opacity: 0.8, marginBottom: 8 }]} />
            <View style={[styles.dot, { width: 10, height: 10, marginBottom: 16 }]} />
          </View>
        </View>
        <AppText variant="h1" center accessibilityRole="header" style={{ marginTop: 18 }}>
          Booking your visit…
        </AppText>
        <AppText variant="body" color={colors.muted} center style={styles.lead}>
          Welly is saving your time with {doctor?.short}. This takes a few seconds.
        </AppText>
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 26 }} accessibilityLabel="Loading" />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { fontSize: 16, lineHeight: 24, marginTop: 8, paddingHorizontal: 24 },
  dots: { position: 'absolute', right: 40, top: 46, flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  dot: { borderRadius: 5, backgroundColor: colors.primary },
});
