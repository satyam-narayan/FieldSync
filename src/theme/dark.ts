import { palette } from './palette';
import { light } from './light';

export const dark = {
  color: {
    primary: palette.field.leaf,
    primary_accent: palette.field.lime,
    background_primary: palette.night.background,
    background_secondary: palette.night.surface,
    background_muted: palette.night.muted,
    text_primary: palette.white[900],
    text_secondary: palette.gray[400],
    text_heading: palette.white[900],
    text_body: palette.night.body,
    text_placeholder: palette.gray[400],
    border: palette.night.border,
    text_default: palette.white[900],
    danger: palette.night.danger,
    danger_strong: palette.red[600],
    success: palette.field.lime,
    pending: palette.night.pending,
    info: palette.field.lime,
    disabled: palette.gray[300],
  },
} satisfies typeof light;
