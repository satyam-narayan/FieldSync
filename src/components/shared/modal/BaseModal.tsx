import React, { memo, ReactNode } from 'react';
import { Modal, Pressable, StyleSheet } from 'react-native';
import { useAppTheme } from '@/context/ThemeContext';
import { palette } from '@/theme';

interface Props {
  isOpen: boolean;
  onClose?: () => void;
  children: ReactNode;
  disableOverlayPress?: boolean;
}

const BaseModal = ({
  isOpen,
  onClose,
  children,
  disableOverlayPress = false,
}: Props) => {
  const { color } = useAppTheme();

  return (
    <Modal
      transparent
      visible={isOpen}
      animationType="none"
      presentationStyle="overFullScreen"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable
        accessible={false}
        style={styles.overlay}
        disabled={disableOverlayPress}
        onPress={onClose}
      >
        <Pressable
          accessible={false}
          style={[
            styles.content,
            { backgroundColor: color.background_primary },
          ]}
        >
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default memo(BaseModal);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: palette.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  content: {
    width: '100%',
    borderRadius: 24,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    shadowColor: palette.black[900],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 10,
  },
});
