import React, { memo, useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import CustomText from '../../text/CustomText';
import CustomButton, { AppButtonProps } from '../../CustomButton';
import BaseModal from '../BaseModal';
import { useAppTheme } from '@/context/ThemeContext';
import { useTranslation } from 'react-i18next';

interface AlertModalProps {
  isOpen: boolean;
  title: string;
  description?: string;
  primaryButton?: Partial<Omit<AppButtonProps, 'onPress'>>;
  secondaryButton?: Partial<Omit<AppButtonProps, 'onPress'>>;
  onPressPrimaryBtn?: () => void;
  onPressSecondaryBtn?: () => void;
}

const AlertModal: React.FC<AlertModalProps> = ({
  isOpen,
  title,
  description,
  primaryButton,
  secondaryButton,
  onPressPrimaryBtn,
  onPressSecondaryBtn,
}) => {
  const { t } = useTranslation();
  const { color } = useAppTheme();

  const resolvedPrimary = useMemo(
    () => ({
      title: t('common.yes'),
      variant: 'danger' as const,
      overrideVariantColor: color.danger_strong,
      ...primaryButton,
    }),
    [color.danger_strong, primaryButton, t],
  );

  const resolvedSecondary = useMemo(
    () => ({
      title: t('common.cancel'),
      variant: 'outline' as const,
      overrideVariantColor: color.border,
      overrideVariantTextColor: color.text_secondary,
      ...secondaryButton,
    }),
    [color.border, color.text_secondary, secondaryButton, t],
  );

  const handlePrimaryPress = useCallback(() => {
    onPressPrimaryBtn?.();
  }, [onPressPrimaryBtn]);

  const handleSecondaryPress = useCallback(() => {
    onPressSecondaryBtn?.();
  }, [onPressSecondaryBtn]);

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onPressSecondaryBtn}
      disableOverlayPress
    >
      <CustomText
        variant="titleSm"
        weight="700"
        textColor={color.text_heading}
        textAlign="center"
        style={styles.title}
      >
        {title}
      </CustomText>

      {description ? (
        <CustomText
          variant="label"
          weight="400"
          textColor={color.text_secondary}
          textAlign="center"
          style={styles.description}
        >
          {description}
        </CustomText>
      ) : null}

      <View style={styles.buttonContainer}>
        <CustomButton
          {...resolvedSecondary}
          onPress={handleSecondaryPress}
          borderRadius={14}
          textVariant="button"
          textWeight="600"
          containerStyle={[styles.button, resolvedSecondary.containerStyle]}
        />
        <CustomButton
          {...resolvedPrimary}
          onPress={handlePrimaryPress}
          borderRadius={14}
          textVariant="button"
          textWeight="600"
          containerStyle={[styles.button, resolvedPrimary.containerStyle]}
        />
      </View>
    </BaseModal>
  );
};

export default memo(AlertModal);

const styles = StyleSheet.create({
  title: {
    marginBottom: 8,
    width: '100%',
  },
  description: {
    marginBottom: 24,
    width: '100%',
    lineHeight: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
    alignItems: 'stretch',
  },
  button: {
    flex: 1,
    minHeight: 48,
    paddingVertical: 14,
  },
});
