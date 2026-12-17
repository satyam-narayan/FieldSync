import { memo, useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useAppTheme } from '@/context/ThemeContext';

type Props = {
  value: boolean;
  onChange: (value: boolean) => void;
  accessibilityLabel: string;
};

const Toggle = ({ value, onChange, accessibilityLabel }: Props) => {
  const { color } = useAppTheme();
  const toggle = useCallback(() => onChange(!value), [onChange, value]);

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value }}
      onPress={toggle}
      style={styles.target}
    >
      <View
        style={[
          styles.track,
          { backgroundColor: value ? color.primary : color.border },
          value && styles.checked,
        ]}
      >
        <View style={[styles.thumb, { backgroundColor: color.text_default }]} />
      </View>
    </Pressable>
  );
};

export default memo(Toggle);

const styles = StyleSheet.create({
  target: { minHeight: 44, justifyContent: 'center' },
  track: { width: 56, height: 28, padding: 3, borderRadius: 14 },
  checked: { alignItems: 'flex-end' },
  thumb: { width: 32, height: 22, borderRadius: 11 },
});
