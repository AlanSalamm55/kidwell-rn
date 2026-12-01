// kidwell design tokens, copied from the Figma styles.
// Every screen imports from here, so a colour or size changes in one place.
import { Platform } from 'react-native';

export const colors = {
  primary: '#2459E0',
  primaryDark: '#1A44AD',
  primarySoft: '#EEF3FF',
  ink: '#101828',
  muted: '#667085',
  border: '#D0D5DD',
  line: '#E4E7EC',
  background: '#F7F8FA',
  surface: '#FFFFFF',
  success: '#067647',
  successSoft: '#ECFDF3',
  error: '#D92D20',
  errorSoft: '#FEF3F2',
  tip: '#FEF6DF', // soft yellow for "Tip from Welly" and "Current time" cards
  // Pastel tiles behind avatars and quick-action icons
  tintBlue: '#EEF3FF',
  tintYellow: '#FEF3DC',
  tintPink: '#FDEDEF',
  tintGreen: '#E7F6EC',
  star: '#F5A524',
  placeholder: '#7D8799', // 3.6:1 on white, darker than the Figma grey so it stays readable
  white: '#FFFFFF',
} as const;

export type Tint = 'blue' | 'yellow' | 'pink' | 'green';
export const tints: Record<Tint, string> = {
  blue: colors.tintBlue,
  yellow: colors.tintYellow,
  pink: colors.tintPink,
  green: colors.tintGreen,
};

// Plus Jakarta Sans, loaded in src/app/_layout.tsx.
// Use the family name for weight. Do not add fontWeight on top: Android ignores it
// for custom fonts and the web fakes a bold.
export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
} as const;

export const type = {
  display: { fontFamily: fonts.bold, fontSize: 30, lineHeight: 38, letterSpacing: -0.4 },
  title: { fontFamily: fonts.bold, fontSize: 26, lineHeight: 32, letterSpacing: -0.3 },
  h1: { fontFamily: fonts.bold, fontSize: 24, lineHeight: 30, letterSpacing: -0.3 },
  h2: { fontFamily: fonts.bold, fontSize: 18, lineHeight: 24 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22 },
  small: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 18 },
  smallStrong: { fontFamily: fonts.semibold, fontSize: 13, lineHeight: 18 },
  label: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 16, letterSpacing: 0.8 },
  button: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22 },
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 10, md: 14, lg: 18, xl: 24, pill: 999 } as const;

// Smallest comfortable tap target (WCAG / Apple HIG).
export const TAP = 44;

// The floating tab bar: height + gap from the bottom edge.
// Tab screens add this much bottom padding so the bar never covers content.
export const TAB_BAR = { height: 64, gap: 12 } as const;

// Soft card shadow. React Native uses shadow* on iOS/web and elevation on Android.
export const shadow = Platform.select({
  android: { elevation: 3 },
  default: {
    shadowColor: '#101828',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
  },
})!;

export const shadowStrong = Platform.select({
  android: { elevation: 8 },
  default: {
    shadowColor: '#2459E0',
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
  },
})!;
