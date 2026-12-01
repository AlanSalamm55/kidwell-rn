// Root layout: loads the fonts, provides the store, and sets up the screen stack.
// The tabs live in (tabs)/. The booking and move flows are stack screens on top of them,
// so they slide in without the tab bar, like in Figma.
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  useFonts,
} from '@expo-google-fonts/plus-jakarta-sans';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';
import { StoreProvider } from '@/store/visits';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    ...Feather.font,
    ...MaterialCommunityIcons.font,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  // Keep the splash screen up until the fonts are ready, so text never "jumps".
  if (!loaded && !error) return null;

  return (
    <StoreProvider>
      <StatusBar style="dark" />
      {/* On a wide browser window the app stays phone-width in the middle. */}
      <View style={styles.page}>
        <View style={styles.app}>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
            {/* `title` is what the browser tab shows on the web. */}
            <Stack.Screen name="index" options={{ title: 'Welcome · kidwell' }} />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="book/[doctorId]" options={{ title: 'Book a visit · kidwell' }} />
            <Stack.Screen name="confirm" options={{ title: 'Check and book · kidwell' }} />
            <Stack.Screen name="booking" options={{ title: 'Booking… · kidwell', gestureEnabled: false, animation: 'fade' }} />
            <Stack.Screen name="booked/[visitId]" options={{ title: 'You’re all set · kidwell', gestureEnabled: false, animation: 'fade' }} />
            <Stack.Screen name="move/[visitId]" options={{ title: 'Move visit · kidwell' }} />
            <Stack.Screen name="moved/[visitId]" options={{ title: 'Visit moved · kidwell', gestureEnabled: false, animation: 'fade' }} />
          </Stack>
        </View>
      </View>
    </StoreProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#EDF0F5' },
  app: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: colors.background, overflow: 'hidden' },
});
