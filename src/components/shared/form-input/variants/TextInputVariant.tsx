import { forwardRef, memo, type ComponentRef } from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppTheme } from '@/context/ThemeContext';
import { isHindiLanguage } from '@/utils/hindiText';
import { TextInputVariantProps } from '../type';
import { FORM_FIELD, formFieldText } from '../formFieldStyles';

type Props = TextInputVariantProps & {
  field: {
    value: string;
    onChange: (text: string) => void;
    onBlur: () => void;
  };
};

const TextInputVariant = forwardRef<ComponentRef<typeof TextInput>, Props>(
  ({ field, placeholder, inputContainerStyle, textInputProps }, ref) => {
    const { color, mode } = useAppTheme();
    const { i18n } = useTranslation();
    return (
      <TextInput
        ref={ref}
        {...textInputProps}
        value={field.value}
        onChangeText={field.onChange}
        onBlur={field.onBlur}
        keyboardAppearance={mode}
        placeholder={placeholder}
        placeholderTextColor={color.text_placeholder}
        cursorColor={color.text_primary}
        underlineColorAndroid="transparent"
        style={[
          formFieldText.input,
          styles.field,
          isHindiLanguage(i18n.language) && formFieldText.inputHindi,
          textInputProps?.multiline && styles.note,
          {
            color: color.text_primary,
            backgroundColor: color.background_primary,
            borderColor: color.border,
          },
          inputContainerStyle,
        ]}
      />
    );
  },
);
export default memo(TextInputVariant);
const styles = StyleSheet.create({
  field: {
    minHeight: FORM_FIELD.height,
    borderWidth: 1,
    borderRadius: FORM_FIELD.radius,
    paddingHorizontal: FORM_FIELD.paddingH,
  },
  note: { paddingVertical: 12, textAlignVertical: 'top' },
});
