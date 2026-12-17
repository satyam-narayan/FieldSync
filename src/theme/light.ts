import { palette } from './palette';

export const light = {
  color: {
    primary: palette.field.leaf,
    primary_accent: palette.field.leaf,
    background_primary: palette.white[900],
    background_secondary: palette.white[200],
    background_muted: palette.field.mist,
    text_primary: palette.field.pine,
    text_secondary: palette.field.muted,
    text_heading: palette.field.pine,
    text_body: palette.field.muted,
    text_placeholder: palette.field.muted,
    border: palette.field.border,
    text_default: palette.white[900],
    danger: palette.red[500],
    danger_strong: palette.red[600],
    success: palette.field.leaf,
    pending: palette.field.amber,
    info: palette.field.leaf,
    disabled: palette.field.mist,
  },
};

export type ColorType = typeof light.color;
