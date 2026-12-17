import React, { memo, useCallback, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useTranslation } from 'react-i18next';
import BaseBottomSheetModal from '@/components/shared/bottom-sheet/BaseBottomSheetModal';
import Toggle from '@/components/shared/form-input/variants/ToggleVariant';
import CustomButton from '@/components/shared/CustomButton';
import CustomText from '@/components/shared/text/CustomText';
import Icon from '@/components/shared/Icon';
import { useNetwork } from '@/context/NetworkContext';
import { USE_MOCK_API } from '@/services/api/axios';
import { simulateVisitFailure } from '@/services/api/mock/mockAdapter';
import { InfoToast } from '@/services/toast';
import { palette, spacing } from '@/theme';

const DevNetwork = () => {
  const sheet = useRef<BottomSheetModal>(null);
  const { t } = useTranslation();
  const { isConnected, setDevOnline } = useNetwork();
  const open = useCallback(() => sheet.current?.present(), []);
  const failNext = useCallback(() => {
    simulateVisitFailure();
    sheet.current?.dismiss();
    InfoToast({ message: t('sync.failure') });
  }, [t]);

  return (
    <>
      <CustomButton
        accessibilityLabel={t(isConnected ? 'sync.online' : 'sync.offline')}
        onPress={open}
        backgroundColor={palette.white.wash}
        containerStyle={styles.button}
      >
        <Icon
          name={isConnected ? 'wifi' : 'wifiOff'}
          size={18}
          stroke={palette.white[900]}
        />
      </CustomButton>
      <BaseBottomSheetModal ref={sheet} accessible={false}>
        <BottomSheetView style={styles.sheet}>
          <CustomText variant="title" weight="700">
            {t('sync.title')}
          </CustomText>
          <View style={styles.row}>
            <CustomText variant="callout" weight="600">
              {t('sync.online')}
            </CustomText>
            <Toggle
              accessibilityLabel={t('sync.online')}
              value={isConnected}
              onChange={setDevOnline}
            />
          </View>
          {USE_MOCK_API && (
            <CustomButton
              fullWidth
              title={t('sync.fail')}
              variant="outline"
              onPress={failNext}
            />
          )}
        </BottomSheetView>
      </BaseBottomSheetModal>
    </>
  );
};

export default memo(DevNetwork);

const styles = StyleSheet.create({
  button: {
    padding: 8,
    width: 38,
    height: 38,
    minHeight: 38,
    borderRadius: 19,
  },
  sheet: { padding: spacing.lg, paddingBottom: 48, gap: spacing.md },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 44,
  },
});
