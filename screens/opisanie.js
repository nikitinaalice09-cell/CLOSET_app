
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from 'react-native';

import { useThemeColors } from '../constants/ThemeContext';

export default function DetailScreen({
  item,
  favorites = [],
  onToggleFavorite,
  onBack,
  onDelete,
  onEdit,
}) {
  const colors = useThemeColors();

  if (!item) {
    return (
      <View style={styles.empty}>
        <Text>Вещь не найдена</Text>
        <TouchableOpacity onPress={onBack} style={styles.button}>
          <Text style={styles.buttonText}>Назад</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFavorite = favorites.some(
    (id) => String(id) === String(item.id)
  );

  const handleFavorite = () => {
    console.log('НАЖАЛИ ИЗБРАННОЕ', item.id);
    onToggleFavorite?.(item.id);
  };

  const handleBack = () => {
    console.log('НАЖАЛИ НАЗАД');
    onBack?.();
  };

  const handleEdit = () => {
    console.log('НАЖАЛИ РЕДАКТИРОВАНИЕ');
    onEdit?.();
  };

  const handleDelete = () => {
    Alert.alert(
      'Удалить вещь?',
      'Это действие нельзя отменить.',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: () => onDelete?.(item.id),
        },
      ]
    );
  };

  const imageUri =
    item.image ||
    item.imageUri ||
    item.photo ||
    null;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.headerButton}>
          <Text style={[styles.headerButtonText, { color: colors.text }]}>
            ‹ Назад
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleFavorite} style={styles.favorite}>
          <Text style={styles.heart}>
            {isFavorite ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>

      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>Нет фотографии</Text>
        </View>
      )}

      <Text style={[styles.name, { color: colors.text }]}>
        {item.name || item.title || 'Без названия'}
      </Text>

      {item.category ? (
        <Text style={[styles.info, { color: colors.text }]}>
          Категория: {item.category}
        </Text>
      ) : null}

      {item.season ? (
        <Text style={[styles.info, { color: colors.text }]}>
          Сезон: {item.season}
        </Text>
      ) : null}

      {item.color ? (
        <Text style={[styles.info, { color: colors.text }]}>
          Цвет: {item.color}
        </Text>
      ) : null}

      {item.size ? (
        <Text style={[styles.info, { color: colors.text }]}>
          Размер: {item.size}
        </Text>
      ) : null}

      {item.description ? (
        <View style={styles.descriptionContainer}>
          <Text style={[styles.descriptionTitle, { color: colors.text }]}>
            Описание
          </Text>
          <Text style={[styles.info, { color: colors.text }]}>
            {item.description}
          </Text>
        </View>
      ) : null}

      <TouchableOpacity onPress={handleEdit} style={styles.button}>
        <Text style={styles.buttonText}>Редактировать</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleDelete}
        style={[styles.button, styles.deleteButton]}
      >
        <Text style={styles.deleteText}>Удалить вещь</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerButton: {
    paddingVertical: 10,
    paddingRight: 20,
  },
  headerButtonText: {
    fontSize: 17,
  },
  favorite: {
    padding: 10,
  },
  heart: {
    fontSize: 32,
    color: '#A87979',
  },
  image: {
    width: '100%',
    height: 330,
    borderRadius: 18,
    backgroundColor: '#EAE4DA',
  },
  imagePlaceholder: {
    width: '100%',
    height: 330,
    borderRadius: 18,
    backgroundColor: '#EAE4DA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#8B735B',
    fontSize: 15,
  },
  name: {
    fontSize: 25,
    fontWeight: '600',
    marginTop: 22,
    marginBottom: 15,
  },
  info: {
    fontSize: 16,
    marginBottom: 10,
    lineHeight: 23,
  },
  descriptionContainer: {
    marginTop: 12,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#8B735B',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#F1E5E2',
  },
  deleteText: {
    color: '#A34F4F',
    fontSize: 16,
    fontWeight: '600',
  },
});
