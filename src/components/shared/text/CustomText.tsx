import { useAppTheme } from '@/context/ThemeContext';
import { FONT_MAP, TYPOGRAPHY } from '@/theme/typography';
import { getHindiTextStyle, isHindiLanguage } from '@/utils/hindiText';
import React, { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, StyleSheet } from 'react-native';
import { CustomTextProps } from './types';

const CustomText = ({
  weight = '400',
  variant = 'body',
  textColor,
  style,
  textAlign,
  numberOfLines,
  children,
}: CustomTextProps) => {
  const { color } = useAppTheme();
  const { i18n } = useTranslation();
  const isHindi = isHindiLanguage(i18n.language);

  const composedStyle = useMemo(() => {
    const base = [
      styles.base,
      TYPOGRAPHY[variant],
      {
        fontFamily: FONT_MAP[weight],
        color: textColor || color.text_primary,
        textAlign: textAlign,
      },
      style,
    ];

    if (!isHindi) {
      return base;
    }

    return [...base, getHindiTextStyle(base)];
  }, [
    variant,
    weight,
    textColor,
    color.text_primary,
    textAlign,
    style,
    isHindi,
  ]);

  return (
    <Text
      allowFontScaling={false}
      style={composedStyle}
      numberOfLines={numberOfLines}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});

export default memo(CustomText);
