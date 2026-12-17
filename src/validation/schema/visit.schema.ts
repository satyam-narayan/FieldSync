import { LIMITS } from '@/constants/limit';
import { REGEX } from '@/constants/regex';
import * as yup from 'yup';
import { MSG } from '../messages';

export const visitSchema = yup.object({
  shop: yup
    .string()
    .trim()
    .required(MSG.required)
    .max(LIMITS.SHOP.max, MSG.max)
    .matches(REGEX.HAS_TEXT, MSG.required),

  outcome: yup.string().trim().required(MSG.selectOption),

  note: yup.string().trim().max(LIMITS.NOTE.max, MSG.max).default(''),
});
