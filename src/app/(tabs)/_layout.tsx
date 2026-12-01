// The four tabs (Home, Visits, Doctors, Profile) with our own floating tab bar.
import { Tabs } from 'expo-router/js-tabs';

import { TabBar } from '@/components/TabBar';
import { colors } from '@/constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}>
      <Tabs.Screen name="home" options={{ title: 'Home · kidwell' }} />
      <Tabs.Screen name="visits" options={{ title: 'My visits · kidwell' }} />
      <Tabs.Screen name="doctors" options={{ title: 'Choose a doctor · kidwell' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile · kidwell' }} />
    </Tabs>
  );
}
