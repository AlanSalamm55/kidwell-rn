// A bottom sheet that asks "are you sure?" before a destructive action (Cancel visit).
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Welly } from '@/components/Brand';
import { AppText, Button } from '@/components/ui';
import { colors } from '@/constants/theme';

export function ConfirmSheet({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onClose,
}: {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.scrim} onPress={onClose} accessibilityLabel="Close" />
      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 20) }]} accessibilityViewIsModal>
        <View style={styles.handle} />
        <Welly pose="oops" width={90} />
        <AppText variant="h2" center accessibilityRole="header" style={{ marginTop: 8 }}>
          {title}
        </AppText>
        <AppText variant="body" color={colors.muted} center style={{ marginTop: 6, marginBottom: 20 }}>
          {message}
        </AppText>
        <View style={{ gap: 10, alignSelf: 'stretch' }}>
          <Button title={confirmLabel} kind="danger" onPress={onConfirm} />
          <Button title={cancelLabel} kind="secondary" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(16,24,40,0.45)' },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    maxWidth: 480,
    alignSelf: 'center',
    width: '100%',
  },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: colors.border, marginBottom: 12 },
});
