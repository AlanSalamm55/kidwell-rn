// Small building blocks used on every screen: text, buttons, cards, avatars, chips, icons.
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState, type ComponentProps, type ReactNode, type Ref } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
  type PressableProps,
  type StyleProp,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { colors, fonts, radius, shadow, TAP, tints, type, type Tint } from '@/constants/theme';

// ---------- Text ----------
type Variant = keyof typeof type;
export function AppText({
  variant = 'body',
  color = colors.ink,
  center,
  style,
  ...rest
}: TextProps & { variant?: Variant; color?: string; center?: boolean }) {
  return <Text {...rest} style={[type[variant], { color }, center && { textAlign: 'center' }, style]} />;
}

// ---------- Icons ----------
// Feather matches the thin line icons in Figma. MaterialCommunityIcons fills the gaps
// (stethoscope, shield with a tick).
export type IconName = ComponentProps<typeof Feather>['name'] | 'stethoscope' | 'shield-check-outline' | 'star' | 'filter-variant' | 'alert-circle-filled';
export function Icon({ name, size = 22, color = colors.ink }: { name: IconName; size?: number; color?: string }) {
  // Icons are decoration: the button or text next to them carries the meaning,
  // so we hide the icon-font glyph from screen readers.
  const glyph =
    name === 'alert-circle-filled' ? (
      <MaterialCommunityIcons name="alert-circle" size={size} color={color} />
    ) : name === 'stethoscope' || name === 'shield-check-outline' || name === 'star' || name === 'filter-variant' ? (
      <MaterialCommunityIcons name={name} size={size} color={color} />
    ) : (
      <Feather name={name} size={size} color={color} />
    );
  return (
    <View aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {glyph}
    </View>
  );
}

// ---------- Buttons ----------
type ButtonKind = 'primary' | 'secondary' | 'soft' | 'danger' | 'link';
export function Button({
  title,
  kind = 'primary',
  disabled,
  loading,
  icon,
  style,
  small,
  textColor,
  ...rest
}: PressableProps & {
  title: string;
  kind?: ButtonKind;
  loading?: boolean;
  icon?: IconName;
  small?: boolean;
  textColor?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const k = buttonKinds[kind];
  const fg = textColor ?? (k.text.color as string);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!disabled, busy: !!loading }}
      disabled={disabled || loading}
      hitSlop={4}
      {...rest}
      style={({ pressed }) => [
        styles.button,
        small && styles.buttonSmall,
        k.box,
        kind === 'primary' && !disabled && styles.primaryShadow,
        pressed && !disabled && (k.pressed ?? styles.pressed),
        disabled && k.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={styles.buttonInner}>
          {icon ? <Icon name={icon} size={18} color={disabled && !textColor ? colors.muted : fg} /> : null}
          <Text style={[type.button, { color: fg }, disabled && k.disabledText]}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}

const buttonKinds: Record<ButtonKind, { box: ViewStyle; text: TextStyle; pressed?: ViewStyle; disabled?: ViewStyle; disabledText?: TextStyle }> = {
  primary: {
    box: { backgroundColor: colors.primary },
    text: { color: colors.white },
    pressed: { backgroundColor: colors.primaryDark, transform: [{ scale: 0.98 }] },
    disabled: { backgroundColor: colors.line },
    disabledText: { color: colors.muted },
  },
  secondary: {
    box: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
    text: { color: colors.primary },
    pressed: { backgroundColor: colors.primarySoft },
  },
  soft: {
    box: { backgroundColor: colors.primarySoft },
    text: { color: colors.primary },
    pressed: { backgroundColor: '#DCE6FF' },
  },
  danger: {
    box: { backgroundColor: colors.error },
    text: { color: colors.white },
    pressed: { backgroundColor: '#B42318' },
  },
  link: {
    box: { backgroundColor: 'transparent', minHeight: TAP },
    text: { color: colors.primary },
    pressed: { opacity: 0.6 },
  },
};

// Round icon button (back arrow, bell, filter).
export function IconButton({
  icon,
  label,
  onPress,
  children,
  active,
}: {
  icon: IconName;
  label: string;
  onPress?: () => void;
  children?: ReactNode;
  active?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [styles.iconButton, active && { backgroundColor: colors.primarySoft, borderColor: colors.primary }, pressed && styles.pressedSoft]}>
      <Icon name={icon} size={22} color={active ? colors.primary : colors.ink} />
      {children}
    </Pressable>
  );
}

// ---------- Card ----------
export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

// ---------- Avatar with initials ----------
export function Avatar({ initials, tint = 'blue', size = 52 }: { initials: string; tint?: Tint; size?: number }) {
  return (
    <View
      accessible={false}
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: tints[tint], alignItems: 'center', justifyContent: 'center' }}>
      <Text style={[type.bodyStrong, { color: colors.primary, fontSize: size * 0.32 }]}>{initials}</Text>
    </View>
  );
}

// ---------- Status chip ("Today", "Confirmed", "On track") ----------
export function Chip({ label, tone = 'success' }: { label: string; tone?: 'success' | 'neutral' }) {
  const fg = tone === 'success' ? colors.success : colors.muted;
  const bg = tone === 'success' ? colors.successSoft : '#F2F4F7';
  return (
    <View style={[styles.chip, { backgroundColor: bg }]}>
      <View style={[styles.chipDot, { backgroundColor: fg }]} />
      <Text style={[type.smallStrong, { color: fg }]}>{label}</Text>
    </View>
  );
}

// ---------- Section label ("RECENT", "MORNING") ----------
export function Label({ children, style }: { children: string; style?: StyleProp<TextStyle> }) {
  return (
    <AppText variant="label" color={colors.muted} style={[{ textTransform: 'uppercase', marginTop: 16, marginBottom: 8 }, style]} accessibilityRole="header">
      {children}
    </AppText>
  );
}

// ---------- Rating ("4.9 · 120 reviews") ----------
export function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <Icon name="star" size={14} color={colors.star} />
      <AppText variant="small" color={colors.muted}>
        {rating} · {reviews} reviews
      </AppText>
    </View>
  );
}

// ---------- Text field ----------
// Blue border while typing, red border when invalid. We draw the border ourselves and turn off
// the browser's own focus outline, which otherwise paints over the red error border.
export function Input({ error, inputRef, style, onFocus, onBlur, ...rest }: TextInputProps & { error?: boolean; inputRef?: Ref<TextInputInstance> }) {
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      ref={inputRef}
      placeholderTextColor={colors.placeholder}
      {...rest}
      aria-invalid={error}
      onFocus={(e) => {
        setFocused(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocused(false);
        onBlur?.(e);
      }}
      style={[styles.input, focused && styles.inputFocus, error && styles.inputError, webNoOutline, style]}
    />
  );
}
const webNoOutline = Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null;

// ---------- Toggle (switch) ----------
// Drawn by hand so it looks like the Figma switch on iPhone, Android and the web.
export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={label}
      onPress={() => onChange(!value)}
      hitSlop={8}
      style={({ pressed }) => [styles.toggle, value && styles.toggleOn, pressed && { opacity: 0.8 }]}>
      <View style={[styles.knob, value && { transform: [{ translateX: 22 }] }]} />
    </Pressable>
  );
}

// ---------- Date tile ("23 OCT") ----------
export function DateTile({ num, month, past }: { num: number; month: string; past?: boolean }) {
  const c = past ? colors.muted : colors.primary;
  return (
    <View style={[styles.dateTile, past && { backgroundColor: '#F2F4F7' }]}>
      <Text style={[type.h1, { color: c, fontSize: 22, lineHeight: 26 }]}>{num}</Text>
      <Text style={[type.label, { color: c, fontSize: 11, textTransform: 'uppercase' }]}>{month}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    fontFamily: fonts.regular,
    fontSize: 17,
    color: colors.ink,
  },
  inputFocus: { borderColor: colors.primary },
  inputError: { borderColor: colors.error },
  toggle: { width: 54, height: 32, borderRadius: 16, backgroundColor: colors.border, padding: 3, justifyContent: 'center' },
  toggleOn: { backgroundColor: colors.primary },
  knob: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.white, shadowColor: '#101828', shadowOpacity: 0.2, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, elevation: 2 },
  dateTile: { width: 58, height: 62, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  button: {
    minHeight: 54,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  buttonSmall: { minHeight: TAP, borderRadius: radius.sm, paddingHorizontal: 12 },
  buttonInner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  primaryShadow: {
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  pressedSoft: { backgroundColor: colors.primarySoft },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    ...shadow,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  chipDot: { width: 6, height: 6, borderRadius: 3 },
});
