
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert
} from 'react-native';

import { useThemeColors } from '../constants/ThemeContext';

const STYLES = [
  'Повседневный',
  'Деловой',
  'Вечерний',
  'Спортивный'
];

export default function CreateScreen({
  items = [],
  outfits = [],
  initialOutfit = null,
  onSaveOutfit,
  onEditOutfit,
  onDeleteOutfit,
  onBack
}) {
  const { colors: COLORS } = useThemeColors();
  const styles = createStyles(COLORS);

  const isEditing = !!initialOutfit;

  const [outfitName, setOutfitName] = useState(
    initialOutfit?.name || ''
  );

  const [selectedStyle, setSelectedStyle] = useState(
    initialOutfit?.style || ''
  );

  const [selectedItems, setSelectedItems] = useState(
    initialOutfit?.items || []
  );

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setOutfitName(initialOutfit?.name || '');
    setSelectedStyle(initialOutfit?.style || '');
    setSelectedItems(initialOutfit?.items || []);
  }, [initialOutfit]);

  const toggleItem = (item) => {
    const alreadySelected = selectedItems.some(
      selected => selected.id === item.id
    );

    if (alreadySelected) {
      setSelectedItems(previous =>
        previous.filter(selected => selected.id !== item.id)
      );
    } else {
      setSelectedItems(previous => [...previous, item]);
    }
  };

  const handleSave = async () => {
    if (!outfitName.trim()) {
      Alert.alert('Название образа', 'Введи название образа.');
      return;
    }

    if (!selectedStyle) {
      Alert.alert('Стиль образа', 'Выбери стиль.');
      return;
    }

    if (selectedItems.length === 0) {
      Alert.alert('Выбери вещи', 'Добавь хотя бы одну вещь.');
      return;
    }

    if (isSaving) return;

    const outfit = {
      id: initialOutfit?.id || Date.now().toString(),
      name: outfitName.trim(),
      style: selectedStyle,
      items: selectedItems
    };

    try {
      setIsSaving(true);

      await onSaveOutfit(outfit);
    } catch (error) {
      console.log('Ошибка сохранения образа:', error);

      Alert.alert(
        'Ошибка',
        'Не удалось сохранить образ. Попробуй ещё раз.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = (outfitId) => {
    Alert.alert(
      'Удалить образ?',
      'Ты действительно хочешь удалить этот образ?',
      [
        {
          text: 'Отмена',
          style: 'cancel'
        },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: async () => {
            try {
              await onDeleteOutfit?.(outfitId);
            } catch (error) {
              console.log('Ошибка удаления образа:', error);

              Alert.alert(
                'Ошибка',
                'Не удалось удалить образ.'
              );
            }
          }
        }
      ]
    );
  };

  const renderStyles = () => (
    <View style={styles.options}>
      {STYLES.map(style => (
        <TouchableOpacity
          key={style}
          style={[
            styles.styleOption,
            selectedStyle === style && styles.selectedStyle
          ]}
          onPress={() => setSelectedStyle(style)}
        >
          <Text
            style={[
              styles.styleText,
              selectedStyle === style && styles.selectedStyleText
            ]}
          >
            {style}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderItem = (item) => {
    const selected = selectedItems.some(
      selectedItem => selectedItem.id === item.id
    );

    return (
      <TouchableOpacity
        key={item.id}
        style={[
          styles.itemCard,
          selected && styles.selectedItemCard
        ]}
        onPress={() => toggleItem(item)}
      >
        {item.image ? (
          <Image
            source={{ uri: item.image }}
            style={styles.itemImage}
          />
        ) : (
          <View style={styles.itemPlaceholder}>
            <Text style={styles.placeholderText}>Нет фото</Text>
          </View>
        )}

        <View style={styles.itemInfo}>
          <Text style={styles.itemName} numberOfLines={1}>
            {item.name}
          </Text>

          <Text style={styles.itemCategory}>
            {item.category}
          </Text>

          <Text style={styles.selectionText}>
            {selected ? '✓ Выбрано' : '+ Добавить'}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>← Назад</Text>
        </TouchableOpacity>

        <Text style={styles.logo}>C L O S E T</Text>
      </View>

      <Text style={styles.title}>
        {isEditing ? 'Редактировать образ' : 'Создать образ'}
      </Text>

      <Text style={styles.subtitle}>
        Собери сочетание своих любимых вещей.
      </Text>

      <Text style={styles.label}>Название образа</Text>

      <TextInput
        style={styles.input}
        placeholder="Например, Образ на каждый день"
        placeholderTextColor={COLORS.textSecondary}
        value={outfitName}
        onChangeText={setOutfitName}
      />

      <Text style={styles.label}>Стиль</Text>

      {renderStyles()}

      <Text style={styles.label}>Выбери вещи из гардероба</Text>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            В твоём гардеробе пока нет вещей.
          </Text>
        </View>
      ) : (
        <View style={styles.itemsList}>
          {items.map(renderItem)}
        </View>
      )}

      <Text style={styles.selectedCount}>
        Выбрано вещей: {selectedItems.length}
      </Text>

      <TouchableOpacity
        style={[
          styles.saveButton,
          isSaving && styles.disabledButton
        ]}
        onPress={handleSave}
        disabled={isSaving}
      >
        <Text style={styles.saveButtonText}>
          {isSaving
            ? 'Сохранение...'
            : isEditing
              ? 'Сохранить изменения'
              : 'Создать образ'}
        </Text>
      </TouchableOpacity>

      {!isEditing && (
        <>
          <Text style={styles.savedTitle}>Мои образы</Text>

          {outfits.length === 0 ? (
            <Text style={styles.emptyText}>
              У тебя пока нет сохранённых образов.
            </Text>
          ) : (
            outfits.map(outfit => (
              <View key={outfit.id} style={styles.outfitCard}>
                <Text style={styles.outfitName}>
                  {outfit.name}
                </Text>

                <Text style={styles.outfitStyle}>
                  {outfit.style}
                </Text>

                <Text style={styles.outfitCount}>
                  Вещей: {outfit.items?.length || 0}
                </Text>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.previewList}
                >
                  {(outfit.items || []).map((item, index) => (
                    item.image ? (
                      <Image
                        key={`${outfit.id}-${item.id}-${index}`}
                        source={{ uri: item.image }}
                        style={styles.previewImage}
                      />
                    ) : (
                      <View
                        key={`${outfit.id}-${item.id}-${index}`}
                        style={styles.previewPlaceholder}
                      />
                    )
                  ))}
                </ScrollView>

                <View style={styles.outfitActions}>
                  <TouchableOpacity
                    style={styles.editOutfitButton}
                    onPress={() => onEditOutfit?.(outfit)}
                  >
                    <Text style={styles.editOutfitText}>
                      Редактировать
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteOutfitButton}
                    onPress={() => confirmDelete(outfit.id)}
                  >
                    <Text style={styles.deleteOutfitText}>
                      Удалить
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </>
      )}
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
    paddingBottom: 40,
  },

  header: {
    paddingTop: 55,
    paddingBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  backText: {
    fontSize: 16,
    color: COLORS.primary,
  },

  logo: {
    fontSize: 16,
    color: COLORS.primary,
    letterSpacing: 3,
  },

  title: {
    fontSize: 27,
    fontWeight: '600',
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 8,
    marginBottom: 20,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 22,
    marginBottom: 12,
  },

  input: {
    height: 52,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
  },

  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  styleOption: {
    paddingHorizontal: 15,
    paddingVertical: 11,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  selectedStyle: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  styleText: {
    fontSize: 13,
    color: COLORS.text,
  },

  selectedStyleText: {
    color: '#FFFFFF',
  },

  itemsList: {
    gap: 12,
  },

  itemCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 13,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  selectedItemCard: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },

  itemImage: {
    width: 90,
    height: 110,
  },

  itemPlaceholder: {
    width: 90,
    height: 110,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  itemInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },

  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },

  itemCategory: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 5,
  },

  selectionText: {
    fontSize: 13,
    color: COLORS.primary,
    marginTop: 9,
    fontWeight: '600',
  },

  selectedCount: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 18,
  },

  saveButton: {
    height: 54,
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  disabledButton: {
    opacity: 0.6,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  savedTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 35,
    marginBottom: 17,
  },

  empty: {
    backgroundColor: COLORS.white,
    borderRadius: 13,
    padding: 20,
  },

  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 10,
  },

  outfitCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginTop: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  outfitName: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
  },

  outfitStyle: {
    fontSize: 13,
    color: COLORS.primary,
    marginTop: 5,
  },

  outfitCount: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 5,
  },

  previewList: {
    marginTop: 12,
  },

  previewImage: {
    width: 65,
    height: 80,
    borderRadius: 8,
    marginRight: 8,
  },

  previewPlaceholder: {
    width: 65,
    height: 80,
    borderRadius: 8,
    backgroundColor: COLORS.secondary,
    marginRight: 8,
  },

  outfitActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
  },

  editOutfitButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  editOutfitText: {
    fontSize: 13,
    color: COLORS.primaryDark,
    fontWeight: '600',
  },

  deleteOutfitButton: {
    flex: 1,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.error,
    justifyContent: 'center',
    alignItems: 'center',
  },

  deleteOutfitText: {
    fontSize: 13,
    color: COLORS.error,
    fontWeight: '600',
  },
});
