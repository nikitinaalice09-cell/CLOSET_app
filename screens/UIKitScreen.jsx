
import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { useThemeColors } from '../constants/ThemeContext';

import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import AppCard from '../components/ui/AppCard';
import StatusBadge from '../components/ui/StatusBadge';
import AppModal from '../components/ui/AppModal';
import AppBottomSheet from '../components/ui/AppBottomSheet';

export default function UIKitScreen() {
  const { colors } = useThemeColors();

  const [name, setName] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [sheetVisible, setSheetVisible] = useState(false);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        CLOSET UI-Kit
      </Text>

      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Демонстрация компонентов интерфейса
      </Text>

      <Text style={[styles.heading, { color: colors.text }]}>
        Кнопки
      </Text>

      <AppButton title="Основная кнопка" onPress={() => {}} />
      <AppButton title="Вторичная кнопка" variant="secondary" onPress={() => {}} />
      <AppButton title="Контурная кнопка" variant="outline" onPress={() => {}} />
      <AppButton title="Удалить" variant="danger" onPress={() => {}} />

      <Text style={[styles.heading, { color: colors.text }]}>
        Поля ввода
      </Text>

      <AppInput
        label="Имя"
        value={name}
        onChangeText={setName}
        placeholder="Введите имя"
      />

      <Text style={[styles.heading, { color: colors.text }]}>
        Статусы
      </Text>

      <View style={styles.badges}>
        <StatusBadge status="pending" />
        <StatusBadge status="in_progress" />
        <StatusBadge status="completed" />
        <StatusBadge status="cancelled" />
      </View>

      <Text style={[styles.heading, { color: colors.text }]}>
        Карточки
      </Text>

      <AppCard>
        <Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>
          Пример карточки
        </Text>
        <Text style={{ color: colors.textSecondary, marginTop: 6 }}>
          Универсальный компонент CLOSET.
        </Text>
      </AppCard>

      <Text style={[styles.heading, { color: colors.text }]}>
        Модальные окна
      </Text>

      <AppButton
        title="Открыть модальное окно"
        onPress={() => setModalVisible(true)}
      />

      <AppButton
        title="Открыть нижнюю панель"
        variant="outline"
        onPress={() => setSheetVisible(true)}
      />

      <AppModal
        visible={modalVisible}
        title="Пример окна"
        onClose={() => setModalVisible(false)}
      >
        <Text style={{ color: colors.text }}>
          Это демонстрация AppModal.
        </Text>
      </AppModal>

      <AppBottomSheet
        visible={sheetVisible}
        title="Нижняя панель"
        onClose={() => setSheetVisible(false)}
      >
        <Text style={{ color: colors.text }}>
          Это демонстрация AppBottomSheet.
        </Text>
      </AppBottomSheet>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    fontSize: 27,
    fontWeight: '700',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    marginBottom: 25,
  },

  heading: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 22,
    marginBottom: 14,
  },

  badges: {
    gap: 10,
    alignItems: 'flex-start',
  },
});
