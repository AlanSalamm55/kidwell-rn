// 05 You're all set!: success state after booking.
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { WellyArt } from '@/components/Brand';
import { VisitSummary } from '@/components/Booking';
import { GuardRedirect } from '@/components/Guard';
import { Screen } from '@/components/Screen';
import { AppText, Button } from '@/components/ui';
import { colors } from '@/constants/theme';
import { findChild, findDoctor, PARENT } from '@/data/clinic';
import { useStore } from '@/store/visits';

export default function Booked() {
  const { visitId } = useLocalSearchParams<{ visitId: string }>();
  const { findVisit } = useStore();
  const [added, setAdded] = useState(false);
  const visit = findVisit(visitId);
  const doctor = findDoctor(visit?.doctorId);
  if (!visit || !doctor) return <GuardRedirect to="/home" />;

  return (
    <Screen title="You’re all set">
      <View style={{ marginTop: 28 }}>
        <WellyArt pose="cheer" size={210} confetti label="Welly cheering" />
      </View>
      <AppText variant="h1" center accessibilityRole="header" style={{ marginTop: 14 }}>
        You’re all set!
      </AppText>
      <AppText variant="body" color={colors.muted} center style={{ fontSize: 16, lineHeight: 24, marginTop: 8, marginBottom: 20, paddingHorizontal: 8 }}>
        We sent the details to {PARENT}’s phone.{visit.remind ? ' Welly will remind you the day before.' : ''}
      </AppText>
      <VisitSummary doctor={doctor} day={visit.day} time={visit.time} childName={findChild(visit.childId)?.name} status="Confirmed" />
      <View style={{ gap: 12, marginTop: 22 }}>
        <Button title="Done" onPress={() => router.dismissTo('/home')} />
        <Button
          title={added ? 'Added to calendar' : 'Add to calendar'}
          kind="secondary"
          icon={added ? 'check' : undefined}
          disabled={added}
          onPress={() => setAdded(true)}
          style={added && { backgroundColor: colors.successSoft, borderColor: colors.successSoft }}
          textColor={added ? colors.success : undefined}
        />
      </View>
    </Screen>
  );
}
