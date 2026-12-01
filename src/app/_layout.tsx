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
import { Asset } from 'expo-asset';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { WELLY } from '@/components/Brand';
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

  // Download the Welly pictures up front. Without this, the 1.5 s "Booking your visit…"
  // screen on the web showed an empty circle because the image was still loading.
  const [imagesReady, setImagesReady] = useState(false);
  useEffect(() => {
    Asset.loadAsync(Object.values(WELLY)).finally(() => setImagesReady(true));
  }, []);

  const ready = (loaded || !!error) && imagesReady;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  // Keep the splash screen up until fonts and pictures are ready, so nothing "jumps".
  if (!ready) return null;

  return (
    <StoreProvider>
      <StatusBar style="dark" />
      {/* On a wide browser window the app stays phone-width in the middle. */}
      <View style={styles.page}>
        <View style={styles.app}>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="book/[doctorId]" />
            <Stack.Screen name="confirm" />
            <Stack.Screen name="booking" options={{ gestureEnabled: false, animation: 'fade' }} />
            <Stack.Screen name="booked/[visitId]" options={{ gestureEnabled: false, animation: 'fade' }} />
            <Stack.Screen name="move/[visitId]" />
            <Stack.Screen name="moved/[visitId]" options={{ gestureEnabled: false, animation: 'fade' }} />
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
