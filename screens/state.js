
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { COLORS } from '../constants/colors';

export default function StateScreen() {
  const [state, setState] = useState('empty');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Состояния приложения</Text>

      {state === 'empty' && (
        <View style={styles.card}>
          <Text style={styles.icon}>□</Text>
          <Text style={styles.cardTitle}>Пока ничего нет</Text>
          <Text style={styles.description}>
            Здесь пока не добавлено ни одной вещи.
          </Text>
        </View>
      )}

      {state === 'loading' && (
        <View style={styles.card}>
          <Text style={styles.icon}>◌</Text>
          <Text style={styles.cardTitle}>Загрузка...</Text>
          <Text style={styles.description}>
            Пожалуйста, подожди.
          </Text>
        </View>
      )}

      {state === 'error' && (
        <View style={styles.card}>
          <Text style={styles.icon}>!</Text>
          <Text style={styles.cardTitle}>Что-то пошло не так</Text>
          <Text style={styles.description}>
            Не удалось загрузить данные.
          </Text>
        </View>
      )}

      <Text style={styles.sectionTitle}>
        Выбрать состояние:
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setState('empty')}
      >
        <Text style={styles.buttonText}>Пустое состояние</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setState('loading')}
      >
        <Text style={styles.buttonText}>Загрузка</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setState('error')}
      >
        <Text style={styles.buttonText}>Ошибка</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 22,
    paddingTop: 45,
  },

  title: {
    fontSize: 23,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 25,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
  },

  icon: {
    fontSize: 40,
    color: COLORS.primary,
    marginBottom: 12,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },

  description: {
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 15,
  },

  button: {
    backgroundColor: COLORS.secondary,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: COLORS.text,
    fontSize: 15,
  },
});
