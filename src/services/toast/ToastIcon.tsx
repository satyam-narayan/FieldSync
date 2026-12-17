import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import type { ToastVariant } from './toastStore';

const TOAST_ICON_SIZE = 30;
const GLYPH = 18;
const STROKE = {
  fill: 'none',
  strokeWidth: 2.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

type Props = {
  variant: ToastVariant;
  accent: string;
  glyphColor: string;
};

const Glyph = memo(
  ({ variant, color }: { variant: ToastVariant; color: string }) => {
    switch (variant) {
      case 'error':
        return (
          <>
            <Path d="M12 6.5v7" stroke={color} {...STROKE} />
            <Circle cx={12} cy={17.5} r={1.5} fill={color} />
          </>
        );
      case 'offline':
        return (
          <>
            <Path d="M4.5 10a11 11 0 0 1 15 0" stroke={color} {...STROKE} />
            <Path d="M8 13.5a6 6 0 0 1 8 0" stroke={color} {...STROKE} />
            <Circle cx={12} cy={17.5} r={1.5} fill={color} />
            <Path d="M4 4l16 16" stroke={color} {...STROKE} />
          </>
        );
      default:
        return (
          <>
            <Circle cx={12} cy={6.8} r={1.5} fill={color} />
            <Path d="M12 10.5v7" stroke={color} {...STROKE} />
          </>
        );
    }
  },
);

const ToastIcon = ({ variant, accent, glyphColor }: Props) => (
  <View style={[styles.circle, { backgroundColor: accent }]}>
    <Svg width={GLYPH} height={GLYPH} viewBox="0 0 24 24">
      <Glyph variant={variant} color={glyphColor} />
    </Svg>
  </View>
);

const styles = StyleSheet.create({
  circle: {
    width: TOAST_ICON_SIZE,
    height: TOAST_ICON_SIZE,
    borderRadius: TOAST_ICON_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default memo(ToastIcon);
