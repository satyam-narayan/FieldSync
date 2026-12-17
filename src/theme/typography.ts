import { normalize } from '@/utils/normalize';
import { FontFamily } from './fonts';

export type FontWeight = '400' | '500' | '600' | '700';

export const FONT_MAP: Record<FontWeight, string> = {
  '400': FontFamily.InterTightRegular,
  '500': FontFamily.InterTightMedium,
  '600': FontFamily.InterTightSemiBold,
  '700': FontFamily.InterTightBold,
};

export type TextVariant =
  | 'footnote'
  | 'subtitle'
  | 'label'
  | 'callout'
  | 'body'
  | 'titleMd'
  | 'titleSm'
  | 'title'
  | 'display'
  | 'button';

export const TYPOGRAPHY = {
  footnote: {
    fontSize: normalize(12),
  },
  subtitle: {
    fontSize: normalize(13),
  },
  label: {
    fontSize: normalize(14),
    marginBottom: 8,
  },
  callout: {
    fontSize: normalize(15),
  },
  body: {
    fontSize: normalize(16),
    marginBottom: 8,
  },
  titleMd: {
    fontSize: normalize(17),
  },
  titleSm: {
    fontSize: normalize(18),
  },
  title: {
    fontSize: normalize(20),
    marginBottom: 8,
  },
  display: {
    fontSize: normalize(26),
  },
  button: {
    fontSize: normalize(16),
    textAlign: 'center',
  },
} as const;
