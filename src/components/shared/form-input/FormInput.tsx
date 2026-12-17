import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useController, FieldValues } from 'react-hook-form';
import { useAppTheme } from '@/context/ThemeContext';
import { spacing } from '@/theme';
import { FormInputProps } from './type';
import CustomText from '../text/CustomText';
import TextInputVariant from './variants/TextInputVariant';
import DropdownVariant from './variants/DropdownVariant';
import { FORM_FIELD } from './formFieldStyles';

const FormInput = <T extends FieldValues>(props: FormInputProps<T>) => {
  const { control, name, label, error, containerStyle, ...input } = props;
  const { field } = useController({ control, name });
  const { color } = useAppTheme();
  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <CustomText style={styles.label} variant="footnote" weight="600">
          {label}
        </CustomText>
      )}
      {input.variant === 'dropdown' ? (
        <DropdownVariant {...input} mode="form" field={field} />
      ) : (
        <TextInputVariant {...input} field={field} ref={field.ref} />
      )}
      {error && (
        <CustomText
          variant="footnote"
          style={styles.error}
          textColor={color.danger}
        >
          {error}
        </CustomText>
      )}
    </View>
  );
};

export default memo(FormInput) as typeof FormInput;

const styles = StyleSheet.create({
  container: { width: '100%', marginBottom: spacing.md },
  label: { marginBottom: FORM_FIELD.labelGap },
  error: { marginTop: 4, marginLeft: 6 },
});
