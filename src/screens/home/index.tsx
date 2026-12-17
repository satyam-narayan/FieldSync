import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  ListRenderItemInfo,
  RefreshControl,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import CustomButton from '@/components/shared/CustomButton';
import GlobalLoader from '@/components/shared/GlobalLoader';
import CustomText from '@/components/shared/text/CustomText';
import Icon from '@/components/shared/Icon';
import DevNetwork from '@/components/visits/DevNetwork';
import EmptyVisits from '@/components/visits/EmptyVisits';
import OutcomeFilter from '@/components/visits/OutcomeFilter';
import PeriodPicker, { Filter } from '@/components/visits/PeriodPicker';
import Settings from '@/components/visits/Settings';
import VisitCard from '@/components/visits/VisitCard';
import VisitCount from '@/components/visits/VisitCount';
import { KEY_EXTRACTORS } from '@/constants/keyExtractor';
import { PAGE_SIZE } from '@/constants/limit';
import { useNetwork } from '@/context/NetworkContext';
import { useGetVisit, useSyncVisits } from '@/hooks/app';
import type { Visit } from '@/storage/visits';
import { palette } from '@/theme';
import { layout } from '@/theme/layout';
import { AppStackScreenProps } from '@/types';
import { bounds } from '@/utils/date';
import { summarizeVisits } from '@/utils/visits';
import styles from './styles';

const Home = ({
  navigation,
  route,
}: AppStackScreenProps<'Home'>) => {
  const { t } = useTranslation();
  const { isConnected } = useNetwork();
  const {
    data: visits,
    isError,
    refetch,
    isLoading,
    isRefetching,
    reload: reloadLocal,
  } = useGetVisit();
  const { pending, sending, retry, retryVisit } = useSyncVisits();
  const [day, setDay] = useState(() => new Date());
  const [filter, setFilter] = useState<Filter>({ period: 'today' });
  const [outcome, setOutcome] = useState('');
  const loading = isLoading && !visits.length;
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    const timer = setTimeout(
      () => setDay(new Date()),
      midnight.getTime() - Date.now(),
    );
    return () => clearTimeout(timer);
  }, [day]);

  useEffect(() => {
    if (route.params?.savedId) {
      setFilter({ period: 'today' });
      setOutcome('');
    }
  }, [route.params?.savedId]);

  const { start, end } = bounds(filter.period, filter.date ?? day);
  const from = start.getTime();
  const until = end.getTime();
  const { matches, synced, failures } = useMemo(
    () => summarizeVisits(visits, from, until, outcome),
    [visits, from, until, outcome],
  );
  const total = matches.length;
  const [limit, setLimit] = useState(PAGE_SIZE);
  const visible = useMemo(() => matches.slice(0, limit), [matches, limit]);
  const showDate =
    filter.period === 'all' ||
    filter.period === 'week' ||
    filter.period === 'month';

  useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [filter.period, from, outcome, route.params?.savedId]);

  const loadMore = useCallback(() => {
    if (limit < total) setLimit(limit + PAGE_SIZE);
  }, [limit, total]);
  const reload = useCallback(() => {
    reloadLocal();
    refetch();
    retry();
  }, [refetch, reloadLocal, retry]);
  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch();
      retry();
    } finally {
      setRefreshing(false);
    }
  }, [refetch, retry]);
  const renderVisit = useCallback(
    ({ item }: ListRenderItemInfo<Visit>) => (
      <VisitCard
        showDate={showDate}
        visit={item}
        sending={sending === item.id}
        canRetry={isConnected}
        onRetry={retryVisit}
      />
    ),
    [isConnected, retryVisit, sending, showDate],
  );
  const log = useCallback(() => navigation.navigate('LogVisit'), [navigation]);

  return (
    <SafeAreaView edges={['bottom']} style={layout.flex}>
      <SafeAreaView edges={['top']} style={styles.header}>
        <View style={styles.row}>
          <View style={styles.brand}>
            <Icon name="fieldSync" size={26} />
            <CustomText
              variant="titleSm"
              weight="700"
              textColor={palette.field.lime}
            >
              FieldSync
            </CustomText>
          </View>
          <View style={styles.actions}>
            {__DEV__ && <DevNetwork />}
            <Settings />
          </View>
        </View>
        <PeriodPicker filter={filter} day={day} onChange={setFilter}>
          <OutcomeFilter value={outcome} onChange={setOutcome} />
        </PeriodPicker>
        <View style={[styles.row, styles.stats]}>
          <VisitCount value={total} label={t('list.visits')} icon="visitShop" />
          <View style={styles.divider} />
          <VisitCount
            value={synced}
            label={t('list.synced')}
            icon="visitSynced"
          />
          <View style={styles.divider} />
          <VisitCount
            value={total - synced}
            label={t('list.pending')}
            icon="visitPending"
          />
        </View>
      </SafeAreaView>
      <GlobalLoader visible={loading} />
      {loading ? (
        <View style={layout.flex} />
      ) : isError && !visits.length ? (
        <View style={styles.empty}>
          <CustomText>{t('list.readError')}</CustomText>
          <CustomButton title={t('common.retry')} onPress={reload} />
        </View>
      ) : (
        <FlatList
          data={visible}
          renderItem={renderVisit}
          keyExtractor={KEY_EXTRACTORS.byId}
          refreshControl={
            <RefreshControl
              refreshing={refreshing || (isRefetching && !loading)}
              onRefresh={refresh}
              tintColor={palette.field.lime}
              colors={[palette.field.leaf]}
            />
          }
          ListEmptyComponent={
            <EmptyVisits
              filtered={!!outcome}
              isToday={filter.period === 'today' || filter.period === 'all'}
            />
          }
          contentContainerStyle={styles.list}
          initialNumToRender={6}
          maxToRenderPerBatch={6}
          windowSize={7}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
        />
      )}
      <View style={styles.footer}>
        {pending > 0 && (!isConnected || pending !== 1 || failures !== 1) && (
          <View style={styles.row}>
            <CustomText variant="subtitle">
              {t('sync.pending', { count: pending })}
            </CustomText>
            {isConnected ? (
              <CustomButton
                title={t(pending > 1 ? 'sync.retryAll' : 'sync.retry')}
                textVariant="subtitle"
                variant="ghost"
                disabled={!!sending}
                onPress={retry}
              />
            ) : (
              <CustomText variant="subtitle" weight="600">
                {t('sync.local')}
              </CustomText>
            )}
          </View>
        )}
        <CustomButton
          fullWidth
          title={t('list.log')}
          onPress={log}
          disabled={loading}
        />
      </View>
    </SafeAreaView>
  );
};

export default Home;
