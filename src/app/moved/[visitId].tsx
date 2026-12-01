// 08 Visit moved!: success state after moving a visit.
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { WellyArt } from '@/components/Brand';
import { VisitSummary } from '@/components/Booking';
import { GuardRedirect } from '@/components/Guard';
import { Screen } from '@/components/Screen';
import { AppText, Button } from '@/components/ui';
import { colors } from '@/constants/theme';
import { findChild, findDoctor, PARENT } from '@/data/clinic';
import { useStore } from '@/store/visits';

export default function Moved() {
  const { visitId } = useLocalSearchParams<{ visitId: string }>();
  const { findVisit } = useStore();
  const visit = findVisit(visitId);
  const doctor = findDoctor(visit?.doctorId);
  if (!visit || !doctor) return <GuardRedirect to="/visits" />;

  return (
    <Screen title="Visit moved">
      <View style={{ marginTop: 28 }}>
        <WellyArt pose="cheer" size={210} confetti label="Welly cheering" />
      </View>
      <AppText variant="h1" center accessibilityRole="header" style={{ marginTop: 14 }}>
        Visit moved!
      </AppText>
      <AppText variant="body" color={colors.muted} center style={{ fontSize: 16, lineHeight: 24, marginTop: 8, marginBottom: 20, paddingHorizontal: 8 }}>
        Your old time is free for another family. We updated {PARENT}’s reminder.
      </AppText>
      <VisitSummary doctor={doctor} day={visit.day} time={visit.time} childName={findChild(visit.childId)?.name} status="Moved" />
      <Button title="Back to Home" onPress={() => router.dismissTo('/home')} style={{ marginTop: 22 }} />
    </Screen>
  );
}
