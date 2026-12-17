import React, { memo, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import CustomButton from '@/components/shared/CustomButton';
import CustomText from '@/components/shared/text/CustomText';
import Icon from '@/components/shared/Icon';
import { outcomes } from '@/constants/outcomes';
import { useAppTheme } from '@/context/ThemeContext';
import type { Visit } from '@/storage/visits';
import { spacing } from '@/theme';
import { layout } from '@/theme/layout';
import { formatVisit } from '@/utils/visits';

const VisitCard = ({
  visit,
  sending,
  showDate,
  canRetry,
  onRetry,
}: {
  visit: Visit;
  sending: boolean;
  showDate: boolean;
  canRetry: boolean;
  onRetry: (id: string) => void;
}) => {
  const { color } = useAppTheme();
  const { t, i18n } = useTranslation();
  const retryUpload = useCallback(() => onRetry(visit.id), [onRetry, visit.id]);
  const outcome = outcomes[visit.outcome];
  const failed = !visit.synced && !sending && visit.attempts > 0;
  const tone = visit.synced
    ? color.success
    : failed
    ? color.danger
    : color.pending;
  const status = visit.synced
    ? t('list.synced')
    : sending
    ? t('list.syncing')
    : failed
    ? t('list.failed')
    : t('list.pending');
  return (
    <View style={[styles.card, { backgroundColor: color.background_primary }]}>
      <View style={styles.row}>
        <CustomText variant="titleMd" weight="700" style={layout.flex}>
          {visit.shop}
        </CustomText>
        <CustomText variant="subtitle" textColor={color.text_body}>
          {formatVisit(visit.createdAt, i18n.language, showDate)}
        </CustomText>
      </View>
      {!!visit.note && (
        <CustomText variant="callout" textColor={color.text_body}>
          {visit.note}
        </CustomText>
      )}
      <View style={[styles.row, styles.meta, { borderColor: color.border }]}>
        <View style={failed ? styles.failureDetails : styles.metaContent}>
          <View style={styles.brand}>
            <Icon
              name={outcome?.icon ?? 'visitShop'}
              size={16}
              stroke={color.text_primary}
            />
            <CustomText variant="subtitle" weight="600">
              {outcome ? t(outcome.key) : visit.outcome}
            </CustomText>
          </View>
          <View style={styles.brand}>
            <Icon
              name={visit.synced ? 'visitSynced' : 'visitPending'}
              size={16}
              stroke={tone}
            />
            <CustomText variant="subtitle" weight="600" textColor={tone}>
              {status}
            </CustomText>
          </View>
        </View>
        {failed && (
          <CustomButton
            title={t('sync.retry')}
            accessibilityLabel={t('sync.retryVisit', { shop: visit.shop })}
            textVariant="subtitle"
            borderRadius={12}
            disabled={!canRetry}
            onPress={retryUpload}
            containerStyle={styles.retryVisit}
          />
        )}
      </View>
    </View>
  );
};

export default memo(VisitCard);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  retryVisit: { minHeight: 44, paddingVertical: 8, paddingHorizontal: 16 },
  failureDetails: { gap: 6 },
  metaContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    width: '100%',
  },
  card: { borderRadius: 18, padding: spacing.md, gap: 12 },
  meta: {
    flexWrap: 'wrap',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 12,
  },
});
