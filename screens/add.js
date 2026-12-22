
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { useThemeColors } from '../constants/ThemeContext';

const CATEGORIES = ['Верх', 'Низ', 'Обувь', 'Аксессуары'];
const SEASONS = ['Весна', 'Лето', 'Осень', 'Зима', 'Все сезоны'];

export default function AddScreen({
  navigation,
  onBack,
  onSave,
  initialItem = null,
}) {
  const { colors: COLORS } = useThemeColors();
  const styles = createStyles(COLORS);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [color, setColor] = useState('');
  const [season, setSeason] = useState('Все сезоны');
  const [size, setSize] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialItem) {
      setName(initialItem.name || '');
      setCategory(initialItem.category || '');
      setColor(initialItem.color || '');
      setSeason(initialItem.season || 'Все сезоны');
      setSize(initialItem.size || '');
      setDescription(initialItem.description || '');
      setImage(initialItem.image || null);
    } else {
      setName('');
      setCategory('');
      setColor('');
      setSeason('Все сезоны');
      setSize('');
      setDescription('');
      setDescription('');
      setImage(null);
    }
  }, [initialItem]);

  const goBack = () => {
    if (onBack) {
      onBack();
    } else if (navigation?.canGoBack()) {
      navigation.goBack();
    }
  };

  const chooseImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Нет доступа',
          'Разреши приложению доступ к фотографиям.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.8,
      });

      if (!result.canceled && result.assets?.length > 0) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      console.log('Ошибка выбора фотографии:', error);
      Alert.alert('Ошибка', 'Не удалось открыть галерею.');
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Ошибка', 'Введи название вещи.');
      return;
    }

    if (!category) {
      Alert.alert('Ошибка', 'Выбери категорию вещи.');
      return;
    }

    if (!onSave) {
      Alert.alert('Ошибка', 'Функция сохранения не подключена.');
      return;
    }

    const item = {
      id: initialItem?.id || Date.now().toString(),
      name: name.trim(),
      category,
      color: color.trim(),
      season,
      size: size.trim(),
      description: description.trim(),
      image,
    };

    try {
      setSaving(true);

      const result = await onSave(item);

      if (result !== false) {
        Alert.alert(
          'Готово!',
          initialItem
            ? 'Изменения сохранены.'
            : 'Вещь добавлена в гардероб.',
          [
            {
              text: 'ОК',
              onPress: goBack,
            },
          ]
        );
      } else {
        Alert.alert('Ошибка', 'Не удалось сохранить вещь.');
      }
    } catch (error) {
      console.log('Ошибка сохранения:', error);
      Alert.alert('Ошибка', 'Не удалось сохранить вещь.');
    } finally {
      setSaving(false);
    }
  };

  const renderOption = (value, selected, onPress) => (
    <TouchableOpacity
      key={value}
      style={[
        styles.option,
        selected === value && styles.optionActive,
      ]}
      onPress={() => onPress(value)}
    >
      <Text
        style={[
          styles.optionText,
          selected === value && styles.optionTextActive,
        ]}
      >
        {value}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity onPress={goBack}>
        <Text style={styles.back}>← Назад</Text>
      </TouchableOpacity>

      <Text style={styles.logo}>C L O S E T</Text>

      <Text style={styles.title}>
        {initialItem ? 'Редактировать вещь' : 'Добавить вещь'}
      </Text>

      <Text style={styles.subtitle}>
        Заполни информацию о своей вещи
      </Text>

      <TouchableOpacity
        style={styles.imagePicker}
        onPress={chooseImage}
        activeOpacity={0.8}
      >
        {image ? (
          <Image
            source={{ uri: image }}
            style={styles.previewImage}
            resizeMode="cover"
          />
        ) : (
          <>
            <Text style={styles.plus}>+</Text>
            <Text style={styles.imageText}>
              Добавить фотографию
            </Text>
          </>
        )}
      </TouchableOpacity>

      {image && (
        <TouchableOpacity
          style={styles.removeImageButton}
          onPress={() => setImage(null)}
        >
          <Text style={styles.removeImageText}>
            Удалить фотографию
          </Text>
        </TouchableOpacity>
      )}

      <Text style={styles.label}>Название вещи *</Text>

      <TextInput
        style={styles.input}
        placeholder="Например, Белая футболка"
        placeholderTextColor={COLORS.textSecondary}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Категория *</Text>

      <View style={styles.options}>
        {CATEGORIES.map(value =>
          renderOption(value, category, setCategory)
        )}
      </View>

      <Text style={styles.label}>Цвет</Text>

      <TextInput
        style={styles.input}
        placeholder="Например, Белый"
        placeholderTextColor={COLORS.textSecondary}
        value={color}
        onChangeText={setColor}
      />

      <Text style={styles.label}>Размер одежды</Text>

      <TextInput
        style={styles.input}
        placeholder="Например, S, M, L, 42, 44"
        placeholderTextColor={COLORS.textSecondary}
        value={size}
        onChangeText={setSize}
      />

      <Text style={styles.label}>Сезон</Text>

      <View style={styles.options}>
        {SEASONS.map(value =>
          renderOption(value, season, setSeason)
        )}
      </View>

      <Text style={styles.label}>Описание</Text>

      <TextInput
        style={[styles.input, styles.descriptionInput]}
        placeholder="Материал, особенности, бренд и другая информация..."
        placeholderTextColor={COLORS.textSecondary}
        value={description}
        onChangeText={setDescription}
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={[
          styles.saveButton,
          saving && { opacity: 0.6 },
        ]}
        onPress={handleSave}
        disabled={saving}
      >
        <Text style={styles.saveButtonText}>
          {saving
            ? 'Сохранение...'
            : initialItem
              ? 'Сохранить изменения'
              : 'Добавить вещь'}
        </Text>
      </TouchableOpacity>

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
}

const createStyles = (COLORS) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 55,
  },
  back: {
    fontSize: 15,
    color: COLORS.primary,
    marginBottom: 25,
  },
  logo: {
    fontSize: 15,
    letterSpacing: 4,
    color: COLORS.primary,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 7,
    marginBottom: 25,
  },
  imagePicker: {
    height: 230,
    backgroundColor: COLORS.secondary,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 15,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  plus: {
    fontSize: 38,
    color: COLORS.primary,
  },
  imageText: {
    fontSize: 14,
    color: COLORS.primary,
    marginTop: 5,
  },
  removeImageButton: {
    alignSelf: 'flex-end',
    marginBottom: 10,
    padding: 5,
  },
  removeImageText: {
    color: COLORS.error,
    fontSize: 13,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 9,
    marginTop: 17,
  },
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 14,
    color: COLORS.text,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  optionActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  optionText: {
    fontSize: 13,
    color: COLORS.text,
  },
  optionTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  descriptionInput: {
    minHeight: 110,
    paddingTop: 14,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 28,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  bottomSpace: {
    height: 35,
  },
});
