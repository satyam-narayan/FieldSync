import { IconName } from '@/assets/icons';
import { Control, FieldValues, Path } from 'react-hook-form';
import { StyleProp, TextInputProps, TextStyle, ViewStyle } from 'react-native';
import { DropdownProps } from 'react-native-element-dropdown/lib/typescript/components/Dropdown/model';

export type DropdownItem = {
  label: string;
  value: string;
  icon?: IconName;
};

export interface BaseFormInputProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export interface TextInputVariantProps {
  inputContainerStyle?: StyleProp<ViewStyle>;
  placeholder: string;
  textInputProps?: Partial<
    Omit<TextInputProps, 'onChangeText' | 'value' | 'placeholder' | 'editable'>
  >;
}

export interface DropdownVariantProps {
  dropdownData: DropdownItem[];
  disabled?: boolean;
  placeholder?: string;
  dropdownStyle?: StyleProp<ViewStyle>;
  dropdownListStyle?: StyleProp<ViewStyle>;
  dropdownProps?: Partial<
    Omit<
      DropdownProps<any>,
      | 'data'
      | 'value'
      | 'onChange'
      | 'labelField'
      | 'valueField'
      | 'placeholder'
      | 'disable'
    >
  >;
}

export interface DateTimeVariantProps {
  displayLabel?: string;
  maximumDate?: Date;
  dateTimeContainerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
  placeholder?: string;
  inputStyle?: StyleProp<TextStyle>;
  showIcon?: boolean;
  iconName?: IconName;
}

export type FormInputProps<T extends FieldValues> = BaseFormInputProps<T> &
  (
    | (TextInputVariantProps & { variant: 'text' })
    | (DropdownVariantProps & { variant: 'dropdown' })
  );
