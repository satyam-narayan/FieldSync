import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { IconName } from '@/assets/icons';
import CustomText from '@/components/shared/text/CustomText';
import Icon from '@/components/shared/Icon';
import { palette, spacing } from '@/theme';

const VisitCount = ({
  value,
  label,
  icon,
}: {
  value: number;
  label: string;
  icon: IconName;
}) => {
  return (
    <View style={styles.count}>
      <CustomText variant="display" weight="700" textColor={palette.white[900]}>
        {value}
      </CustomText>
      <View style={styles.brand}>
        <Icon name={icon} size={13} stroke={palette.field.lime} />
        <CustomText
          variant="footnote"
          weight="500"
          textColor={palette.white[900]}
        >
          {label}
        </CustomText>
      </View>
    </View>
  );
};

export default memo(VisitCount);

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  count: { alignItems: 'center', flex: 1, gap: spacing.xs },
});
