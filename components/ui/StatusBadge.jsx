
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { useThemeColors } from '../../constants/ThemeContext';

export function getStatusConfig(status) {
  const statuses = {
    pending: {
      text: 'Ожидает',
      background: '#FFF0D6',
      color: '#A66B13',
    },
    in_progress: {
      text: 'В процессе',
      background: '#E4EDFF',
      color: '#3765A8',
    },
    completed: {
      text: 'Завершено',
      background: '#DDF3E4',
      color: '#347A4B',
    },
    cancelled: {
      text: 'Отменено',
      background: '#FCE4E2',
      color: '#B54740',
    },
  };

  return statuses[status] || statuses.pending;
}

export default function StatusBadge({ status = 'pending' }) {
  const { colors } = useThemeColors();
  const config = getStatusConfig(status);

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.background },
      ]}
    >
      <Text style={[styles.text, { color: config.color }]}>
        {config.text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 100,
  },

  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});
