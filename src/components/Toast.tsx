// A short message that slides up for a few seconds ("Visit cancelled · Undo").
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Icon, type IconName } from '@/components/ui';
import { colors, radius, TAB_BAR } from '@/constants/theme';

type ToastData = { text: string; icon?: IconName; action?: string; onAction?: () => void };

export function useToast({ aboveTabBar = false } = {}) {
  const [toast, setToast] = useState<ToastData | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function show(data: ToastData, ms = 3000) {
    if (timer.current) clearTimeout(timer.current);
    setToast(data);
    timer.current = setTimeout(() => setToast(null), ms);
  }

  const node = toast ? (
    <View
      style={[styles.toast, { bottom: aboveTabBar ? TAB_BAR.height + TAB_BAR.gap + 24 : 24 }]}
      accessibilityLiveRegion="polite"
      accessibilityRole="alert">
      <Icon name={toast.icon ?? 'check-circle'} size={18} color={colors.white} />
      <AppText variant="smallStrong" color={colors.white} style={{ flex: 1, fontSize: 14 }}>
        {toast.text}
      </AppText>
      {toast.action ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setToast(null);
            toast.onAction?.();
          }}
          style={({ pressed }) => [styles.action, pressed && { opacity: 0.6 }]}>
          <AppText variant="smallStrong" color="#A9C1FF" style={{ fontSize: 14 }}>
            {toast.action}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  ) : null;

  return { show, node };
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.ink,
    borderRadius: radius.md,
    paddingLeft: 16,
    paddingRight: 6,
    minHeight: 52,
  },
  action: { minHeight: 44, minWidth: 44, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
});
