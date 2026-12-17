import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';

const styles = StyleSheet.create({
  form: { padding: spacing.md, paddingBottom: spacing.lg },
  card: {
    borderRadius: 22,
    padding: spacing.md,
    gap: spacing.md,
  },
  field: { marginBottom: 0 },
  note: { minHeight: 112 },
  footer: { paddingHorizontal: spacing.md, paddingBottom: spacing.sm },
});

export default styles;
