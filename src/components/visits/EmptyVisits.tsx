import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import CustomText from '@/components/shared/text/CustomText';
import Icon from '@/components/shared/Icon';
import { useAppTheme } from '@/context/ThemeContext';
import { spacing } from '@/theme';

const EmptyVisits = ({
  isToday,
  filtered,
}: {
  isToday: boolean;
  filtered: boolean;
}) => {
  const { t } = useTranslation();
  const { color } = useAppTheme();
  return (
    <View style={styles.empty}>
      <View style={styles.mark}>
        <Icon name="storefront" width={208} height={150} />
      </View>
      <CustomText variant="title" weight="700">
        {t(
          filtered ? 'list.noMatches' : isToday ? 'list.empty' : 'period.none',
        )}
      </CustomText>
      <CustomText
        variant="callout"
        textAlign="center"
        textColor={color.text_body}
      >
        {t(
          filtered
            ? 'list.changeFilters'
            : isToday
            ? 'list.hint'
            : 'period.hint',
        )}
      </CustomText>
    </View>
  );
};

export default memo(EmptyVisits);

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  mark: { marginBottom: spacing.md },
});
