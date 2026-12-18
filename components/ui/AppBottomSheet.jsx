
import React from 'react';

import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
} from 'react-native';

import { useThemeColors } from '../../constants/ThemeContext';

export default function AppBottomSheet({
  visible,
  onClose,
  title,
  children,
}) {
  const { colors } = useThemeColors();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.sheet,
                { backgroundColor: colors.white },
              ]}
            >
              <View style={styles.handle} />

              <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text }]}>
                  {title}
                </Text>

                <TouchableOpacity onPress={onClose}>
                  <Text style={[styles.close, { color: colors.textSecondary }]}>
                    ✕
                  </Text>
                </TouchableOpacity>
              </View>

              {children}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },

  sheet: {
    width: '100%',
    minHeight: 200,
    maxHeight: '80%',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 20,
    paddingBottom: 30,
  },

  handle: {
    width: 42,
    height: 5,
    borderRadius: 10,
    backgroundColor: '#B8B2A9',
    alignSelf: 'center',
    marginBottom: 18,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  title: {
    fontSize: 19,
    fontWeight: '700',
    flex: 1,
  },

  close: {
    fontSize: 22,
    paddingLeft: 12,
  },
});
