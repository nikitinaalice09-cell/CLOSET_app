
import React from 'react';

import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useThemeColors } from '../../constants/ThemeContext';

export default function AppCard({
  children,
  onPress,
  style,
}) {
  const { colors } = useThemeColors();

  const cardStyle = [
    styles.card,
    {
      backgroundColor: colors.white,
      shadowColor: '#000000',
    },
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyle}
        onPress={onPress}
        activeOpacity={0.85}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={cardStyle}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.08,
    shadowRadius: 6,

    elevation: 3,
  },
});
