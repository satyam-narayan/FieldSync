import { useAppTheme } from '@/context/ThemeContext';
import Haptics from '@mhpdev/react-native-haptics';
import React, { memo, useRef, useCallback, ReactNode, useMemo } from 'react';
import {
  Pressable,
  type PressableStateCallbackType,
  View,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from 'react-native';
import CustomText from './text/CustomText';
import { palette } from '@/theme';
import { normalize } from '@/utils/normalize';
import { isHindiLanguage } from '@/utils/hindiText';
import { isIOS } from '@/constants/device';
import Icon from './Icon';
import { IconName } from '@/assets/icons';
import type { FontWeight, TextVariant } from '@/theme/typography';
import { useTranslation } from 'react-i18next';

type Variant = 'primary' | 'outline' | 'danger' | 'ghost';

export interface AppButtonProps {
  title?: string;
  accessibilityLabel?: string;
  selected?: boolean;
  onPress?: () => Promise<void> | void;

  variant?: Variant;
  overrideVariantColor?: string;
  overrideVariantTextColor?: string;

  disabled?: boolean;
  fullWidth?: boolean;

  leftIcon?: IconName;
  iconSize?: number;

  containerStyle?: StyleProp<ViewStyle>;
  textVariant?: TextVariant;
  textWeight?: FontWeight;

  backgroundColor?: string;
  borderRadius?: number;

  children?: ReactNode;
}

const CustomButton = ({
  title,
  accessibilityLabel,
  selected,
  onPress,

  variant = 'primary',
  overrideVariantColor,
  overrideVariantTextColor,

  disabled = false,
  fullWidth = false,

  leftIcon,
  iconSize = 18,

  backgroundColor,
  borderRadius = 16,

  containerStyle,
  textVariant = 'button',
  textWeight = '600',
  children,
}: AppButtonProps) => {
  const pressLock = useRef(false);
  const { color } = useAppTheme();
  const { i18n } = useTranslation();
  const isHindi = isHindiLanguage(i18n.language);

  const handlePress = useCallback(async () => {
    if (pressLock.current || disabled) return;

    pressLock.current = true;
    try {
      Haptics.impact('light');
      await onPress?.();
    } finally {
      pressLock.current = false;
    }
  }, [disabled, onPress]);

  const isIconOnly = !title && !children && !!leftIcon;

  const variantButtonStyle = useMemo(
    () => ({
      primary: { backgroundColor: overrideVariantColor || color.primary },
      danger: { backgroundColor: overrideVariantColor || color.danger },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: overrideVariantColor || color.primary_accent,
      },
      ghost: {
        backgroundColor: overrideVariantColor || 'transparent',
      },
    }),
    [color, overrideVariantColor],
  );

  const variantTextStyle = useMemo(
    () => ({
      primary: { color: overrideVariantTextColor || color.text_default },
      danger: { color: overrideVariantTextColor || color.text_default },
      outline: { color: overrideVariantTextColor || color.primary_accent },
      ghost: { color: color.primary_accent },
    }),
    [color, overrideVariantTextColor],
  );

  const pressStyle = useCallback(
    ({ pressed }: PressableStateCallbackType) => [
      buttonStyles.base,
      isHindi && buttonStyles.baseHindi,
      variantButtonStyle[variant],
      fullWidth && buttonStyles.fullWidth,
      disabled && buttonStyles.disabled,
      pressed && isIOS && buttonStyles.pressedIOS,
      pressed && !isIOS && buttonStyles.pressedAndroid,
      backgroundColor && { backgroundColor },
      { borderRadius },
      containerStyle,
    ],
    [
      isHindi,
      variantButtonStyle,
      variant,
      fullWidth,
      disabled,
      backgroundColor,
      borderRadius,
      containerStyle,
    ],
  );

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{
        disabled,
        selected,
      }}
      style={pressStyle}
      android_ripple={{
        color: palette.white.ripple,
        borderless: true,
        foreground: true,
      }}
    >
      {isIconOnly ? (
        <Icon name={leftIcon!} size={iconSize} />
      ) : (
        <>
          {leftIcon && <Icon name={leftIcon} size={iconSize} />}
          <View style={buttonStyles.content}>
            {title ? (
              <CustomText
                style={[buttonStyles.title, variantTextStyle[variant]]}
                variant={textVariant}
                weight={textWeight}
                numberOfLines={1}
              >
                {title}
              </CustomText>
            ) : (
              children
            )}
          </View>
        </>
      )}
    </Pressable>
  );
};

export default memo(CustomButton);

const buttonStyles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: 12,
    minHeight: normalize(46),
    gap: 8,
  },
  /** Extra vertical room for Devanagari matras inside overflow:hidden. */
  baseHindi: {
    paddingVertical: 14,
    minHeight: normalize(50),
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.8,
  },
  pressedIOS: {
    opacity: 0.9,
    transform: [{ scale: 0.94 }],
  },
  pressedAndroid: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
  },
  title: {
    flexShrink: 0,
  },
});
