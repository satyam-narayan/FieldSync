import React, { memo, useCallback, useRef } from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useTranslation } from 'react-i18next';
import BaseBottomSheetModal from '@/components/shared/bottom-sheet/BaseBottomSheetModal';
import CustomButton from '@/components/shared/CustomButton';
import CustomText from '@/components/shared/text/CustomText';
import Icon from '@/components/shared/Icon';
import { outcomes } from '@/constants/outcomes';
import { useAppTheme } from '@/context/ThemeContext';
import { palette, spacing } from '@/theme';
import { layout } from '@/theme/layout';

const options = ['', ...Object.keys(outcomes)];

const OutcomeOption = memo(({
  value,
  selected,
  onSelect,
}: {
  value: string;
  selected: boolean;
  onSelect: (value: string) => void;
}) => {
  const { t } = useTranslation();
  const { color } = useAppTheme();
  const choose = useCallback(() => onSelect(value), [onSelect, value]);
  const label = value ? t(outcomes[value].key) : t('list.allOutcomes');
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={
        value ? t('list.filterBy', { outcome: label }) : t('list.allOutcomes')
      }
      onPress={choose}
      style={[
        styles.option,
        selected && { backgroundColor: color.primary_accent + '18' },
      ]}
    >
      <Icon
        name={value ? outcomes[value].icon : 'visitShop'}
        size={20}
        stroke={selected ? color.primary_accent : color.text_secondary}
      />
      <CustomText
        variant="callout"
        weight={selected ? '700' : '500'}
        style={layout.flex}
        textColor={selected ? color.primary_accent : color.text_primary}
      >
        {label}
      </CustomText>
      {selected && (
        <Icon name="visitSynced" size={19} stroke={color.primary_accent} />
      )}
    </Pressable>
  );
});

const OutcomeFilter = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  const sheet = useRef<BottomSheetModal>(null);
  const { t } = useTranslation();
  const { bottom } = useSafeAreaInsets();
  const active = !!value;
  const label = active ? t(outcomes[value].key) : t('list.filter');
  const tone = active ? palette.field.pine : palette.white[900];
  const open = useCallback(() => sheet.current?.present(), []);
  const choose = useCallback(
    (next: string) => {
      onChange(next);
      sheet.current?.dismiss();
    },
    [onChange],
  );

  return (
    <>
      <CustomButton
        accessibilityLabel={
          active
            ? t('list.filterActive', { outcome: label })
            : t('list.filterOutcome')
        }
        selected={active}
        onPress={open}
        backgroundColor={active ? palette.field.lime : palette.white.wash}
        borderRadius={24}
        containerStyle={styles.trigger}
      >
        <View style={styles.triggerContent}>
          <Icon name="visitFilter" size={16} stroke={tone} />
          <CustomText
            variant="subtitle"
            weight="600"
            textColor={tone}
            numberOfLines={1}
            style={styles.triggerLabel}
          >
            {label}
          </CustomText>
        </View>
      </CustomButton>
      <BaseBottomSheetModal ref={sheet} accessible={false}>
        <BottomSheetView
          style={[styles.sheet, { paddingBottom: Math.max(bottom, spacing.lg) }]}
        >
          <CustomText variant="title" weight="700">
            {t('list.filterOutcome')}
          </CustomText>
          {options.map(option => (
            <OutcomeOption
              key={option}
              value={option}
              selected={value === option}
              onSelect={choose}
            />
          ))}
        </BottomSheetView>
      </BaseBottomSheetModal>
    </>
  );
};

export default memo(OutcomeFilter);

const styles = StyleSheet.create({
  trigger: {
    minHeight: 36,
    maxWidth: 168,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 24,
  },
  triggerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  triggerLabel: { maxWidth: 120, flexShrink: 1 },
  sheet: { paddingHorizontal: 20, gap: spacing.xs },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    gap: 12,
  },
});
