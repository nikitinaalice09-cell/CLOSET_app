
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';

import { useThemeColors } from '../constants/ThemeContext';

export default function DetailScreen({
  item,
  favorites = [],
  onToggleFavorite,
  onBack,
  onDelete,
  onEdit
}) {
  const { colors: COLORS } = useThemeColors();
  const styles = createStyles(COLORS);

  if (!item) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>Вещь не найдена</Text>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>← Назад</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFavorite = favorites.includes(item.id);

  const confirmDelete = () => {
    Alert.alert(
      'Удалить вещь?',
      'Ты действительно хочешь удалить эту вещь из гардероба?',
      [
        {
          text: 'Отмена',
          style: 'cancel',
        },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: () => onDelete(item.id),
        },
      ]
    );
  };

  const renderDetail = (label, value) => (
    <View style={styles.detailRow} key={label}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>
        {value || 'Не указано'}
      </Text>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>← Назад</Text>
        </TouchableOpacity>

        <Text style={styles.logo}>C L O S E T</Text>
      </View>

      {item.image ? (
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>
            Нет фотографии
          </Text>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.nameRow}>
          <View style={styles.nameContainer}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.category}>{item.category}</Text>
          </View>

          <TouchableOpacity
            style={[
              styles.favoriteButton,
              isFavorite && styles.favoriteButtonActive
            ]}
            onPress={() => onToggleFavorite?.(item.id)}
          >
            <Text
              style={[
                styles.favoriteIcon,
                isFavorite && styles.favoriteIconActive
              ]}
            >
              {isFavorite ? '♥' : '♡'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.favoriteHint}>
          {isFavorite ? 'В избранном' : 'Добавить в избранное'}
        </Text>

        <Text style={styles.sectionTitle}>
          Информация о вещи
        </Text>

        <View style={styles.detailsCard}>
          {renderDetail('Цвет', item.color)}
          <View style={styles.divider} />

          {renderDetail('Размер', item.size)}
          <View style={styles.divider} />

          {renderDetail('Сезон', item.season)}
          <View style={styles.divider} />

          {renderDetail('Категория', item.category)}
        </View>

        <Text style={styles.sectionTitle}>Описание</Text>

        <View style={styles.descriptionCard}>
          <Text style={styles.description}>
            {item.description || 'Описание пока не добавлено.'}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.editButton}
          onPress={onEdit}
        >
          <Text style={styles.editButtonText}>
            Редактировать вещь
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={confirmDelete}
        >
          <Text style={styles.deleteButtonText}>
            Удалить вещь
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
}

const createStyles = (COLORS) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 55,
  },

  back: {
    fontSize: 15,
    color: COLORS.primary,
    marginBottom: 22,
  },

  logo: {
    fontSize: 15,
    letterSpacing: 4,
    color: COLORS.primary,
    marginBottom: 20,
  },

  image: {
    width: '100%',
    height: 360,
    backgroundColor: COLORS.secondary,
  },

  imagePlaceholder: {
    width: '100%',
    height: 300,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 24,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  nameContainer: {
    flex: 1,
    paddingRight: 10,
  },

  name: {
    fontSize: 25,
    fontWeight: '600',
    color: COLORS.text,
  },

  category: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 7,
  },

  favoriteButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },

  favoriteButtonActive: {
    backgroundColor: COLORS.secondary,
    borderColor: COLORS.primary,
  },

  favoriteIcon: {
    fontSize: 27,
    color: COLORS.primary,
  },

  favoriteIconActive: {
    color: COLORS.error,
  },

  favoriteHint: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 7,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 27,
    marginBottom: 13,
  },

  detailsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 13,
    paddingHorizontal: 16,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },

  detailLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  detailValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
    maxWidth: '55%',
    textAlign: 'right',
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  descriptionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 13,
    padding: 16,
    minHeight: 75,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.text,
  },

  editButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 27,
  },

  editButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  deleteButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.error,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },

  deleteButtonText: {
    color: COLORS.error,
    fontSize: 15,
    fontWeight: '600',
  },

  emptyText: {
    fontSize: 16,
    color: COLORS.text,
    margin: 22,
  },

  bottomSpace: {
    height: 35,
  },
});
