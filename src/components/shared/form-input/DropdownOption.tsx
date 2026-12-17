import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { IconName } from '@/assets/icons';
import Icon from '@/components/shared/Icon';
import CustomText from '@/components/shared/text/CustomText';
import { useAppTheme } from '@/context/ThemeContext';
import { layout } from '@/theme/layout';

const DropdownOption = ({
  label,
  icon,
  selected,
}: {
  label: string;
  icon?: IconName;
  selected?: boolean;
}) => {
  const { color } = useAppTheme();
  const tone = selected ? color.primary_accent : color.text_secondary;
  return (
    <View style={styles.option}>
      {!!icon && <Icon name={icon} size={20} stroke={tone} />}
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
    </View>
  );
};

export default memo(DropdownOption);

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 12,
  },
});
