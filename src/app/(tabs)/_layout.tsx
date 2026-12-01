// The four tabs (Home, Visits, Doctors, Profile) with our own floating tab bar.
import { Tabs } from 'expo-router/js-tabs';

import { TabBar } from '@/components/TabBar';
import { colors } from '@/constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="visits" />
      <Tabs.Screen name="doctors" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
