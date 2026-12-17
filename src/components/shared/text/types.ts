import { FontWeight, TextVariant } from '@/theme/typography';
import { ReactNode } from 'react';
import { StyleProp, TextStyle } from 'react-native';

export type TextAlignType = 'auto' | 'left' | 'right' | 'center' | 'justify';

export interface CustomTextProps {
  weight?: FontWeight;
  variant?: TextVariant;
  textColor?: string;
  textAlign?: TextAlignType;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  children: ReactNode;
}
