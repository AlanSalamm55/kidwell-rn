// The frame every screen sits in: safe areas, scrolling, an optional header,
// an optional fixed bottom button (CTA), and room for the floating tab bar.
import { router, useIsFocused, type Href } from 'expo-router';
import Head from 'expo-router/head';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText, IconButton } from '@/components/ui';
import { colors, TAB_BAR } from '@/constants/theme';

export function Screen({
  title,
  children,
  header,
  cta,
  withTabBar,
  centered,
}: {
  title?: string; // shown in the browser tab on the web
  children: ReactNode;
  header?: ReactNode;
  cta?: ReactNode;
  withTabBar?: boolean;
  centered?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();
  const top = Math.max(insets.top, 12);
  // Tab screens leave space for the floating bar so it never covers the last card.
  const bottom = withTabBar ? TAB_BAR.height + TAB_BAR.gap + Math.max(insets.bottom, 12) + 16 : cta ? 24 : Math.max(insets.bottom, 24);

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* Only the screen on top sets the title: screens further down the stack stay mounted. */}
      {title && focused ? (
        <Head>
          <title>{`${title} · kidwell`}</title>
        </Head>
      ) : null}
      <ScrollView
        style={styles.root}
        contentContainerStyle={[styles.content, { paddingTop: top, paddingBottom: bottom }, centered && styles.centered]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {header}
        {children}
      </ScrollView>
      {cta ? <View style={[styles.cta, { paddingBottom: Math.max(insets.bottom, 16) }]}>{cta}</View> : null}
    </KeyboardAvoidingView>
  );
}

// Back arrow + centred title, like "Choose a doctor" and "Check and book".
export function Header({ title, fallback = '/home', right }: { title: string; fallback?: Href; right?: ReactNode }) {
  const goBack = () => (router.canGoBack() ? router.back() : router.replace(fallback));
  return (
    <View style={styles.header}>
      <IconButton icon="chevron-left" label="Back" onPress={goBack} />
      <AppText variant="h2" style={styles.headerTitle} accessibilityRole="header" numberOfLines={1}>
        {title}
      </AppText>
      <View style={styles.headerSide}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, flexGrow: 1 },
  centered: { justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, marginTop: 4 },
  headerTitle: { flex: 1, textAlign: 'center' },
  headerSide: { width: 48, alignItems: 'flex-end' },
  cta: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
});
