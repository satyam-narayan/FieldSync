import React, { useCallback, useMemo, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHeaderHeight } from '@react-navigation/elements';
import { NavigationAction, usePreventRemove } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { yupResolver } from '@hookform/resolvers/yup';
import { InferType } from 'yup';
import CustomButton from '@/components/shared/CustomButton';
import FormInput from '@/components/shared/form-input/FormInput';
import AlertModal from '@/components/shared/modal/common/AlertModal';
import { LIMITS } from '@/constants/limit';
import { outcomes } from '@/constants/outcomes';
import { isIOS } from '@/constants/device';
import { useAppTheme } from '@/context/ThemeContext';
import { useMutationVisit } from '@/hooks/app';
import { ErrorToast } from '@/services/toast';
import { layout } from '@/theme/layout';
import { AppStackScreenProps } from '@/types';
import { visitSchema } from '@/validation/schema/visit.schema';
import { tValError } from '@/validation/tValError';
import styles from './styles';

type VisitFormType = InferType<typeof visitSchema>;

const defaults = { shop: '', outcome: '', note: '' };
const shopProps = {
  autoCorrect: false,
  autoCapitalize: 'words',
  maxLength: 120,
  returnKeyType: 'done',
} as const;
const noteProps = {
  autoCorrect: false,
  multiline: true,
  maxLength: 1000,
  textAlignVertical: 'top',
} as const;

const LogVisit = ({
  navigation,
}: AppStackScreenProps<'LogVisit'>) => {
  const { t } = useTranslation();
  const options = useMemo(
    () =>
      Object.entries(outcomes).map(([value, info]) => ({
        value,
        label: t(info.key),
        icon: info.icon,
      })),
    [t],
  );
  const dropdownProps = {
    accessibilityLabel: t('form.select'),
    testID: 'visit-outcome',
  };
  const headerHeight = useHeaderHeight();
  const { color } = useAppTheme();
  const { mutate } = useMutationVisit();
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<VisitFormType>({
    defaultValues: defaults,
    resolver: yupResolver(visitSchema),
  });
  const [exit, setExit] = useState<NavigationAction>();
  const [saved, setSaved] = useState<string>();
  const askDiscard = useCallback(
    ({ data }: { data: { action: NavigationAction } }) => setExit(data.action),
    [],
  );
  usePreventRemove(isDirty && !saved, askDiscard);
  const cancel = useCallback(() => setExit(undefined), []);
  const confirm = useCallback(() => {
    if (exit) navigation.dispatch(exit);
  }, [exit, navigation]);
  const submit = useCallback(
    (values: VisitFormType) => {
      try {
        const visit = mutate({
          shop: values.shop,
          outcome: values.outcome,
          note: values.note ?? '',
        });
        setSaved(visit.id);
      } catch {
        ErrorToast({
          title: t('form.failed'),
          message: t('form.storage'),
        });
      }
    },
    [mutate, t],
  );
  React.useEffect(() => {
    if (saved) navigation.popTo('Home', { savedId: saved });
  }, [navigation, saved]);
  const onSave = useMemo(() => handleSubmit(submit), [handleSubmit, submit]);

  return (
    <SafeAreaView style={layout.flex} edges={['bottom']}>
      <KeyboardAvoidingView
        style={layout.flex}
        behavior={isIOS ? 'padding' : undefined}
        keyboardVerticalOffset={isIOS ? headerHeight : 0}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.form}
        >
          <View
            style={[styles.card, { backgroundColor: color.background_primary }]}
          >
            <FormInput
              control={control}
              variant="text"
              name="shop"
              label={t('form.shop')}
              placeholder={t('form.enter')}
              error={tValError(t, errors.shop, {
                field: t('form.shop'),
                ...LIMITS.SHOP,
              })}
              textInputProps={shopProps}
              containerStyle={styles.field}
            />
            <FormInput
              control={control}
              variant="dropdown"
              name="outcome"
              label={t('form.outcome')}
              placeholder={t('form.select')}
              dropdownProps={dropdownProps}
              dropdownData={options}
              error={tValError(t, errors.outcome, {
                field: t('form.outcome'),
              })}
              containerStyle={styles.field}
            />
            <FormInput
              control={control}
              variant="text"
              name="note"
              label={t('form.note')}
              placeholder={t('form.placeholder')}
              textInputProps={noteProps}
              error={tValError(t, errors.note, {
                field: t('form.note'),
                ...LIMITS.NOTE,
              })}
              inputContainerStyle={styles.note}
              containerStyle={styles.field}
            />
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <CustomButton
            fullWidth
            title={t('form.save')}
            onPress={onSave}
            disabled={!!saved || isSubmitting}
          />
        </View>
      </KeyboardAvoidingView>
      <AlertModal
        isOpen={!!exit}
        title={t('form.discardTitle')}
        description={t('form.discardHint')}
        primaryButton={{ title: t('form.discard') }}
        secondaryButton={{ title: t('form.keep') }}
        onPressPrimaryBtn={confirm}
        onPressSecondaryBtn={cancel}
      />
    </SafeAreaView>
  );
};

export default LogVisit;
