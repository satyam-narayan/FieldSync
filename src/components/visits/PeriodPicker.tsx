import React, { memo, useCallback, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import DropdownVariant from '@/components/shared/form-input/variants/DropdownVariant';
import DateTimeVariant from '@/components/shared/form-input/variants/DateTimeVariant';
import CustomButton from '@/components/shared/CustomButton';
import CustomText from '@/components/shared/text/CustomText';
import Icon from '@/components/shared/Icon';
import { useAppTheme } from '@/context/ThemeContext';
import { palette, FontFamily } from '@/theme';
import { layout } from '@/theme/layout';
import { bounds, periodLabel, periods, Period, shift } from '@/utils/date';

export type Filter = { period: Period; date?: Date };
type Props = {
  children: React.ReactNode;
  filter: Filter;
  day: Date;
  onChange: (filter: Filter) => void;
};
const periodIcons = {
  all: 'visitShop',
  today: 'visitPending',
  date: 'visitFollowUp',
  week: 'visitWeek',
  month: 'visitMonth',
} as const;

const arrow = (open?: boolean) => (
  <Icon
    name="visitArrow"
    size={21}
    stroke={palette.field.lime}
    style={open ? styles.open : undefined}
  />
);

const PeriodPicker = ({ filter, day, onChange, children }: Props) => {
  const { t, i18n } = useTranslation();
  const { period, date } = filter;
  const anchor = date ?? day;
  const options = useMemo(
    () =>
      periods.map(value => ({
        value,
        label: t(`period.${value}` as const),
        icon: periodIcons[value],
      })),
    [t],
  );
  const { color } = useAppTheme();
  const dropdownProps = useMemo(
    () => ({
      testID: 'period',
      accessibilityLabel: t('period.choose'),
      selectedTextStyle: styles.title,
      selectedTextProps: {
        numberOfLines: 1,
        adjustsFontSizeToFit: true,
        minimumFontScale: 0.65,
      },
      renderRightIcon: arrow,
      itemContainerStyle: styles.item,
      activeColor: color.primary_accent + '18',
      backgroundColor: palette.field.menu,
      autoScroll: false,
      maxHeight: 280,
    }),
    [color.primary_accent, t],
  );
  const select = useCallback(
    (value: string) => {
      const next = periods.find(item => item === value);
      if (next)
        onChange({
          period: next,
          date: next === 'today' || next === 'all' ? undefined : date,
        });
    },
    [date, onChange],
  );
  const pick = useCallback(
    (value: Date) => onChange({ period, date: value }),
    [period, onChange],
  );
  const previous = useCallback(
    () => pick(shift(period, anchor, -1)),
    [anchor, period, pick],
  );
  const next = useCallback(
    () => pick(shift(period, anchor, 1)),
    [anchor, period, pick],
  );
  const label = useMemo(
    () => (period === 'all' ? '' : periodLabel(period, anchor, i18n.language)),
    [period, anchor, i18n.language],
  );
  const current = bounds(period, anchor).end > day;
  return (
    <View>
      <View style={styles.heading}>
        <View style={layout.flex}>
          <DropdownVariant
            mode="standalone"
            dropdownData={options}
            value={period}
            onChange={select}
            dropdownProps={dropdownProps}
            dropdownStyle={styles.trigger}
            dropdownListStyle={styles.list}
          />
        </View>
        {children}
      </View>
      {period === 'all' ? null : period === 'today' ? (
        <CustomText variant="callout" textColor={palette.white.label}>
          {label}
        </CustomText>
      ) : (
        <View style={styles.row}>
          <CustomButton
            accessibilityLabel={t('period.previous')}
            onPress={previous}
            containerStyle={styles.step}
            backgroundColor={palette.white.soft}
          >
            <Icon
              name="visitArrow"
              stroke={palette.white[900]}
              size={18}
              style={styles.prev}
            />
          </CustomButton>
          <View style={styles.pickerWrap}>
            <DateTimeVariant
              mode="standalone"
              value={anchor}
              onChange={pick}
              maximumDate={day}
              displayLabel={label}
              dateTimeContainerStyle={styles.picker}
              inputStyle={styles.date}
            />
          </View>
          <CustomButton
            accessibilityLabel={t('period.next')}
            onPress={next}
            disabled={current}
            containerStyle={styles.step}
            backgroundColor={palette.white.soft}
          >
            <Icon
              name="visitArrow"
              stroke={current ? palette.white.dim : palette.white[900]}
              size={18}
              style={styles.next}
            />
          </CustomButton>
        </View>
      )}
    </View>
  );
};

export default memo(PeriodPicker);

const styles = StyleSheet.create({
  heading: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  trigger: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    alignSelf: 'flex-start',
    width: 'auto',
    paddingLeft: 0,
    paddingRight: 6,
    height: 54,
  },
  title: {
    flex: 0,
    flexShrink: 1,
    marginRight: 9,
    fontFamily: FontFamily.InterTightBold,
    fontSize: 29,
    lineHeight: 42,
    color: palette.white[900],
  },
  open: { transform: [{ rotate: '180deg' }] },
  list: {
    width: 252,
    maxWidth: '90%',
    maxHeight: 280,
    borderRadius: 18,
    padding: 6,
    overflow: 'visible',
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 14,
    shadowOpacity: 0.18,
    elevation: 8,
  },
  item: { borderRadius: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  pickerWrap: { flex: 1, minWidth: 0 },
  picker: {
    backgroundColor: palette.white.soft,
    borderWidth: 0,
    minHeight: 42,
    height: 42,
    paddingHorizontal: 9,
  },
  date: {
    color: palette.white[900],
    textAlign: 'center',
    fontSize: 14,
    includeFontPadding: true,
  },
  step: { minHeight: 42, minWidth: 40, padding: 6, borderRadius: 12 },
  prev: { transform: [{ rotate: '90deg' }] },
  next: { transform: [{ rotate: '-90deg' }] },
});
