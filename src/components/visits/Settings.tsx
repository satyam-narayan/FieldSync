import React, { memo, useCallback, useRef } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useTranslation } from 'react-i18next';
import BaseBottomSheetModal from '@/components/shared/bottom-sheet/BaseBottomSheetModal';
import Toggle from '@/components/shared/form-input/variants/ToggleVariant';
import CustomButton from '@/components/shared/CustomButton';
import CustomText from '@/components/shared/text/CustomText';
import { useAppLanguage } from '@/context/LanguageContext';
import { useAppTheme } from '@/context/ThemeContext';
import { palette, spacing } from '@/theme';

const Settings = () => {
  const sheet = useRef<BottomSheetModal>(null);
  const { t } = useTranslation();
  const { bottom } = useSafeAreaInsets();
  const { color, mode, setMode } = useAppTheme();
  const { language, setLanguage } = useAppLanguage();
  const open = useCallback(() => sheet.current?.present(), []);
  const toggle = useCallback(
    (value: boolean) => setMode(value ? 'dark' : 'light'),
    [setMode],
  );
  const english = useCallback(() => setLanguage('en'), [setLanguage]);
  const hindi = useCallback(() => setLanguage('hi'), [setLanguage]);
  return (
    <>
      <CustomButton
        accessibilityLabel={t('settings.title')}
        leftIcon="setting"
        iconSize={21}
        onPress={open}
        backgroundColor={palette.white.wash}
        containerStyle={styles.button}
      />
      <BaseBottomSheetModal ref={sheet} accessible={false}>
        <BottomSheetView
          style={[styles.body, { paddingBottom: Math.max(bottom, spacing.lg) }]}
        >
          <CustomText variant="display" weight="700" style={styles.header}>
            {t('settings.title')}
          </CustomText>
          <View
            style={[styles.row, styles.divider, { borderColor: color.border }]}
          >
            <CustomText variant="callout" weight="600">
              {t('settings.dark')}
            </CustomText>
            <Toggle
              accessibilityLabel={t('settings.dark')}
              value={mode === 'dark'}
              onChange={toggle}
            />
          </View>
          <View style={styles.row}>
            <CustomText variant="callout" weight="600">
              {t('settings.language')}
            </CustomText>
            <View
              style={[
                styles.segments,
                {
                  backgroundColor: color.background_muted,
                  borderColor: color.border,
                },
              ]}
            >
              <CustomButton
                title={t('settings.en')}
                onPress={english}
                selected={language === 'en'}
                variant={language === 'en' ? 'primary' : 'ghost'}
                textVariant="subtitle"
                borderRadius={11}
                containerStyle={styles.language}
              />
              <CustomButton
                title={t('settings.hi')}
                onPress={hindi}
                selected={language === 'hi'}
                variant={language === 'hi' ? 'primary' : 'ghost'}
                textVariant="subtitle"
                borderRadius={11}
                containerStyle={styles.language}
              />
            </View>
          </View>
        </BottomSheetView>
      </BaseBottomSheetModal>
    </>
  );
};

export default memo(Settings);

const styles = StyleSheet.create({
  body: { paddingHorizontal: 20 },
  header: { marginBottom: spacing.sm },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth },
  segments: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 15,
    padding: 3,
    gap: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
    minHeight: 70,
    paddingVertical: 12,
  },
  button: {
    padding: 8,
    width: 38,
    height: 38,
    minHeight: 38,
    borderRadius: 19,
  },
  language: {
    minWidth: 78,
    minHeight: 44,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
});
