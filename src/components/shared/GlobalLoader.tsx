import { memo } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAppTheme } from '@/context/ThemeContext';
import { palette } from '@/theme';

const GlobalLoader = ({ visible }: { visible: boolean }) => {
  const { color } = useAppTheme();

  if (!visible) return null;

  return (
    <View style={styles.overlay} pointerEvents="auto">
      <View
        style={[
          styles.loaderBox,
          { backgroundColor: color.background_secondary },
        ]}
      >
        <ActivityIndicator size="large" color={color.primary} />
      </View>
    </View>
  );
};

export default memo(GlobalLoader);

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 100,
    elevation: 100,
    backgroundColor: palette.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderBox: {
    width: 70,
    height: 70,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: palette.black[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});
