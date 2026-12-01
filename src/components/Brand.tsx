// kidwell logo and Welly the mascot (with the soft circle and confetti from Figma).
import { Image, StyleSheet, View } from 'react-native';

import { AppText, Icon } from '@/components/ui';
import { colors } from '@/constants/theme';

export const WELLY = {
  hi: require('@/assets/images/welly/welly_hi.png'),
  cheer: require('@/assets/images/welly/welly_cheer.png'),
  think: require('@/assets/images/welly/welly_think.png'),
  empty: require('@/assets/images/welly/welly_empty.png'),
  oops: require('@/assets/images/welly/welly_oops.png'),
};
export type Pose = keyof typeof WELLY;

// Welly on his own (PNG is 200 x 220, so height = width * 1.1).
export function Welly({ pose, width, label }: { pose: Pose; width: number; label?: string }) {
  return (
    <Image
      source={WELLY[pose]}
      style={{ width, height: width * 1.1 }}
      resizeMode="contain"
      accessible={!!label}
      accessibilityLabel={label}
      accessibilityIgnoresInvertColors
    />
  );
}

// Welly inside a pale blue circle, optionally with confetti around it.
export function WellyArt({ pose, size = 240, confetti, label }: { pose: Pose; size?: number; confetti?: boolean; label?: string }) {
  return (
    <View style={[styles.art, { height: size + 40 }]}>
      {confetti ? <Confetti /> : null}
      <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
        <Welly pose={pose} width={size * 0.72} label={label} />
      </View>
    </View>
  );
}

// Decorative dots and bars, placed like the Figma frames. Hidden from screen readers.
function Confetti() {
  const bits: { left: string; top: string; w: number; h: number; color: string; rotate?: string; round?: boolean }[] = [
    { left: '8%', top: '22%', w: 10, h: 10, color: '#F7B731', round: true },
    { left: '36%', top: '4%', w: 6, h: 6, color: '#F7B731', round: true },
    { left: '64%', top: '2%', w: 8, h: 14, color: colors.primary, rotate: '-30deg' },
    { left: '77%', top: '10%', w: 12, h: 20, color: colors.success, rotate: '-25deg' },
    { left: '20%', top: '46%', w: 7, h: 14, color: colors.primary, rotate: '15deg' },
    { left: '17%', top: '74%', w: 7, h: 7, color: '#F7B731', round: true },
    { left: '86%', top: '44%', w: 8, h: 8, color: '#FDE2E7', round: true },
    { left: '80%', top: '80%', w: 8, h: 14, color: colors.primary, rotate: '-35deg' },
  ];
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {bits.map((b, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: b.left as `${number}%`,
            top: b.top as `${number}%`,
            width: b.w,
            height: b.h,
            borderRadius: b.round ? b.w / 2 : 2,
            backgroundColor: b.color,
            transform: b.rotate ? [{ rotate: b.rotate }] : undefined,
          }}
        />
      ))}
    </View>
  );
}

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const tile = size === 'lg' ? 36 : 34;
  return (
    <View style={styles.logo} accessibilityRole="header" accessibilityLabel="kidwell">
      <View style={[styles.logoTile, { width: tile, height: tile, borderRadius: tile * 0.28 }]}>
        <Icon name="calendar" size={tile * 0.58} color={colors.white} />
      </View>
      <AppText variant="h1" style={{ fontSize: size === 'lg' ? 22 : 23 }}>
        kidwell
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  art: { alignItems: 'center', justifyContent: 'center', alignSelf: 'stretch' },
  circle: { backgroundColor: '#EAF0FE', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoTile: { backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
});
