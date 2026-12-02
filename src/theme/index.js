import { Platform } from 'react-native';

export const colors = {
  background: '#F6F1E8',
  surface: '#FFFFFF',
  surfaceMuted: '#EFE7DA',
  primary: '#1F4D3A',
  primaryDark: '#153628',
  primarySoft: '#E2EDE7',
  accent: '#C8963E',
  text: '#1F2620',
  textMuted: '#6E7568',
  border: '#E6DCCB',
  danger: '#B4433C',
  dangerSoft: '#FBEAE8',
  star: '#D9A441',
  white: '#FFFFFF',
  overlay: 'rgba(19, 27, 21, 0.5)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const shadow = {
  card: {
    shadowColor: '#2B2417',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  floating: {
    shadowColor: '#153628',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
};

export const fonts = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' }),
};
