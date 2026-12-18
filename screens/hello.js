
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image
} from 'react-native';

import { useThemeColors } from '../constants/ThemeContext';

export default function HomeScreen({
  items = [],
  onOpenWardrobe,
  onAddItem,
  onCreateOutfit,
  onOpenItem
}) {
  const [search, setSearch] = useState('');

  const { colors: COLORS } = useThemeColors();
  const styles = createStyles(COLORS);

  const filteredItems = items.filter(item => {
    const query = search.trim().toLowerCase();

    if (!query) return false;

    return (
      (item.name || '').toLowerCase().includes(query) ||
      (item.category || '').toLowerCase().includes(query) ||
      (item.color || '').toLowerCase().includes(query)
    );
  });

  const upperCount = items.filter(
    item => item.category === 'Верх'
  ).length;

  const lowerCount = items.filter(
    item => item.category === 'Низ'
  ).length;

  const renderSearchResults = () => {
    if (!search.trim()) return null;

    return (
      <View style={styles.searchResults}>
        <Text style={styles.searchTitle}>
          Результаты поиска
        </Text>

        {filteredItems.length === 0 ? (
          <Text style={styles.emptySearch}>
            Ничего не найдено
          </Text>
        ) : (
          filteredItems.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.searchItem}
              onPress={() => onOpenItem?.(item)}
            >
              {item.image ? (
                <Image
                  source={{ uri: item.image }}
                  style={styles.searchImage}
                />
              ) : (
                <View style={styles.searchPlaceholder} />
              )}

              <View style={styles.searchInfo}>
                <Text style={styles.searchItemName}>
                  {item.name}
                </Text>

                <Text style={styles.searchItemCategory}>
                  {item.category} · {item.color || 'Цвет не указан'}
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))
        )}
      </View>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.logo}>C L O S E T</Text>
        <Text style={styles.greeting}>Привет!</Text>
        <Text style={styles.subtitle}>
          Твой стиль начинается здесь.
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>⌕</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Поиск вещей..."
          placeholderTextColor={COLORS.textSecondary}
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={styles.clearSearch}>×</Text>
          </TouchableOpacity>
        )}
      </View>

      {renderSearchResults()}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Образ дня</Text>
      </View>

      <TouchableOpacity
        style={styles.dailyCard}
        onPress={onCreateOutfit}
      >
        <View style={styles.dailyContent}>
          <Text style={styles.dailyTitle}>
            Образ на сегодня
          </Text>

          <Text style={styles.dailyDescription}>
            Создай сочетание своих любимых вещей
          </Text>

          <View style={styles.dailyButton}>
            <Text style={styles.dailyButtonText}>
              Создать образ →
            </Text>
          </View>
        </View>

        <Text style={styles.dailyDecoration}>✦</Text>
      </TouchableOpacity>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Мой гардероб</Text>

        <TouchableOpacity onPress={onOpenWardrobe}>
          <Text style={styles.seeAll}>Смотреть всё →</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Всего вещей</Text>
        <Text style={styles.totalNumber}>{items.length}</Text>
      </View>

      <View style={styles.categories}>
        <TouchableOpacity
          style={styles.categoryCard}
          onPress={onOpenWardrobe}
        >
          <Text style={styles.categoryName}>Верх</Text>
          <Text style={styles.categoryNumber}>{upperCount}</Text>
          <Text style={styles.categoryDescription}>
            вещей
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.categoryCard}
          onPress={onOpenWardrobe}
        >
          <Text style={styles.categoryName}>Низ</Text>
          <Text style={styles.categoryNumber}>{lowerCount}</Text>
          <Text style={styles.categoryDescription}>
            вещей
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddItem}
      >
        <Text style={styles.addButtonText}>
          + Добавить вещь
        </Text>
      </TouchableOpacity>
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
    paddingBottom: 35,
  },

  header: {
    paddingTop: 55,
    paddingBottom: 22,
  },

  logo: {
    fontSize: 17,
    letterSpacing: 4,
    color: COLORS.primary,
    marginBottom: 28,
  },

  greeting: {
    fontSize: 29,
    fontWeight: '600',
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 7,
  },

  searchContainer: {
    height: 53,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  searchIcon: {
    fontSize: 25,
    color: COLORS.textSecondary,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },

  clearSearch: {
    fontSize: 24,
    color: COLORS.textSecondary,
    paddingHorizontal: 5,
  },

  searchResults: {
    backgroundColor: COLORS.white,
    borderRadius: 13,
    padding: 14,
    marginTop: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  searchTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 10,
  },

  emptySearch: {
    fontSize: 13,
    color: COLORS.textSecondary,
    paddingVertical: 10,
  },

  searchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  searchImage: {
    width: 48,
    height: 55,
    borderRadius: 7,
  },

  searchPlaceholder: {
    width: 48,
    height: 55,
    borderRadius: 7,
    backgroundColor: COLORS.secondary,
  },

  searchInfo: {
    flex: 1,
    marginLeft: 12,
  },

  searchItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },

  searchItemCategory: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 5,
  },

  arrow: {
    fontSize: 24,
    color: COLORS.primary,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 29,
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
  },

  seeAll: {
    fontSize: 13,
    color: COLORS.primary,
  },

  dailyCard: {
    backgroundColor: COLORS.secondary,
    borderRadius: 16,
    padding: 20,
    minHeight: 155,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dailyContent: {
    flex: 1,
  },

  dailyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },

  dailyDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 8,
    maxWidth: 220,
    lineHeight: 19,
  },

  dailyButton: {
    marginTop: 15,
  },

  dailyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },

  dailyDecoration: {
    fontSize: 48,
    color: COLORS.primary,
    marginLeft: 8,
  },

  totalCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  totalLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  totalNumber: {
    fontSize: 25,
    fontWeight: '600',
    color: COLORS.primary,
  },

  categories: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },

  categoryCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  categoryName: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '600',
  },

  categoryNumber: {
    fontSize: 27,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 12,
  },

  categoryDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  addButton: {
    height: 54,
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
