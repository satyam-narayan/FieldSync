import { StyleSheet } from 'react-native';
import { palette, spacing } from '@/theme';

const styles = StyleSheet.create({
  header: {
    backgroundColor: palette.field.pine,
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 12,
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  actions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  divider: {
    width: StyleSheet.hairlineWidth,
    alignSelf: 'stretch',
    backgroundColor: palette.white.line,
  },
  stats: {
    backgroundColor: palette.white.faint,
    borderRadius: 18,
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  list: { flexGrow: 1, gap: 12, padding: spacing.md },
  footer: { padding: spacing.md, gap: spacing.sm },
});

export default styles;
