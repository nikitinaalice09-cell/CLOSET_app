
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image
} from 'react-native';

import { useThemeColors } from '../constants/ThemeContext';

const CATEGORIES = [
  'Все',
  'Верх',
  'Низ',
  'Обувь',
  'Аксессуары'
];

const SEASONS = [
  'Все сезоны',
  'Весна',
  'Лето',
  'Осень',
  'Зима'
];

export default function WardrobeScreen({
  items = [],
  onAddItem,
  onOpenItem
}) {
  const { colors: COLORS } = useThemeColors();
  const styles = createStyles(COLORS);

  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [selectedColor, setSelectedColor] = useState('Все цвета');
  const [selectedSeason, setSelectedSeason] = useState('Все сезоны');

  const colors = [
    'Все цвета',
    ...new Set(
      items
        .map(item => item.color)
        .filter(color => color && color.trim() !== '')
    )
  ];

  const filteredItems = items.filter(item => {
    const categoryMatch =
      selectedCategory === 'Все' ||
      item.category === selectedCategory;

    const colorMatch =
      selectedColor === 'Все цвета' ||
      item.color === selectedColor;

    const seasonMatch =
      selectedSeason === 'Все сезоны' ||
      item.season === selectedSeason ||
      item.season === 'Все сезоны';

    return categoryMatch && colorMatch && seasonMatch;
  });

  const countCategory = (category) => {
    if (category === 'Все') return items.length;

    return items.filter(item => item.category === category).length;
  };

  const renderFilter = (value, selected, onPress) => (
    <TouchableOpacity
      key={value}
      style={[
        styles.filterButton,
        selected === value && styles.filterButtonActive
      ]}
      onPress={() => onPress(value)}
    >
      <Text
        style={[
          styles.filterText,
          selected === value && styles.filterTextActive
        ]}
      >
        {value}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.logo}>C L O S E T</Text>
        <Text style={styles.title}>Мой гардероб</Text>
        <Text style={styles.subtitle}>
          Все твои вещи в одном месте
        </Text>
      </View>

      <View style={styles.stats}>
        <Text style={styles.statsNumber}>{items.length}</Text>
        <Text style={styles.statsLabel}>вещей в гардеробе</Text>
      </View>

      <Text style={styles.sectionTitle}>Категории</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersContainer}
      >
        {CATEGORIES.map(category =>
          renderFilter(
            category,
            selectedCategory,
            setSelectedCategory
          )
        )}
      </ScrollView>

      <Text style={styles.filterTitle}>Цвет</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersContainer}
      >
        {colors.map(color =>
          renderFilter(
            color,
            selectedColor,
            setSelectedColor
          )
        )}
      </ScrollView>

      <Text style={styles.filterTitle}>Сезон</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filtersContainer}
      >
        {SEASONS.map(season =>
          renderFilter(
            season,
            selectedSeason,
            setSelectedSeason
          )
        )}
      </ScrollView>

      <View style={styles.itemsHeader}>
        <Text style={styles.sectionTitle}>Мои вещи</Text>
        <Text style={styles.itemsCount}>
          {filteredItems.length} шт.
        </Text>
      </View>

      {filteredItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>
            Здесь пока пусто
          </Text>

          <Text style={styles.emptyText}>
            Добавь вещь или измени фильтры
          </Text>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => {
              setSelectedCategory('Все');
              setSelectedColor('Все цвета');
              setSelectedSeason('Все сезоны');
            }}
          >
            <Text style={styles.resetButtonText}>
              Сбросить фильтры
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.grid}>
          {filteredItems.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.itemCard}
              onPress={() => onOpenItem && onOpenItem(item)}
              activeOpacity={0.8}
            >
              {item.image ? (
                <Image
                  source={{ uri: item.image }}
                  style={styles.itemImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Text style={styles.placeholderText}>
                    Нет фото
                  </Text>
                </View>
              )}

              <View style={styles.itemInfo}>
                <Text
                  style={styles.itemName}
                  numberOfLines={1}
                >
                  {item.name}
                </Text>

                <Text style={styles.itemCategory}>
                  {item.category}
                </Text>

                {item.color ? (
                  <Text style={styles.itemColor}>
                    {item.color}
                  </Text>
                ) : null}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddItem}
      >
        <Text style={styles.addButtonText}>
          + Добавить вещь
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

  header: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 20,
  },

  logo: {
    fontSize: 15,
    letterSpacing: 4,
    color: COLORS.primary,
    marginBottom: 25,
  },

  title: {
    fontSize: 27,
    fontWeight: '600',
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 7,
  },

  stats: {
    marginHorizontal: 22,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 18,
    marginBottom: 25,
  },

  statsNumber: {
    fontSize: 28,
    fontWeight: '600',
    color: COLORS.primary,
  },

  statsLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: 22,
    marginBottom: 14,
  },

  filtersContainer: {
    paddingHorizontal: 22,
    paddingBottom: 8,
    gap: 8,
  },

  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filterText: {
    fontSize: 13,
    color: COLORS.text,
  },

  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  filterTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text,
    marginLeft: 22,
    marginTop: 18,
    marginBottom: 10,
  },

  itemsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    marginRight: 22,
  },

  itemsCount: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 14,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },

  itemCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 13,
    overflow: 'hidden',
    marginBottom: 14,
  },

  itemImage: {
    width: '100%',
    height: 165,
    backgroundColor: COLORS.secondary,
  },

  imagePlaceholder: {
    height: 165,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },

  itemInfo: {
    padding: 11,
  },

  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },

  itemCategory: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 5,
  },

  itemColor: {
    fontSize: 12,
    color: COLORS.primary,
    marginTop: 4,
  },

  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 35,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
  },

  emptyText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },

  resetButton: {
    marginTop: 18,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 20,
    backgroundColor: COLORS.secondary,
  },

  resetButtonText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
  },

  addButton: {
    backgroundColor: COLORS.primary,
    marginHorizontal: 22,
    marginTop: 15,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  bottomSpace: {
    height: 25,
  },
});
