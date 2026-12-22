import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useThemeColors } from '../constants/ThemeContext';
import { useWardrobeStore } from '../store/useWardrobeStore';

export default function ProductDetailsScreen({ route, navigation }) {
  const { colors: COLORS } = useThemeColors();
  const styles = createStyles(COLORS);

  const product = route.params?.product;
  const { items, favorites, toggleFavorite, addItem, deleteItem } = useWardrobeStore();

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Товар не найден</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>Назад</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFav = favorites.includes(product.id);
  const inWardrobe = items.some((i) => i.id === product.id);

  const handleAdd = async () => {
    await addItem(product);
    Alert.alert('Готово', 'Добавлено в гардероб');
  };

  const handleDelete = async () => {
    await deleteItem(product.id);
    Alert.alert('Удалено', 'Удалено из гардероба');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Назад</Text>
        </TouchableOpacity>
        <Text style={styles.logo}>C L O S E T</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {product.image ? (
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
        ) : (
          <View style={styles.placeholder}><Text style={styles.muted}>{product.name}</Text></View>
        )}

        <Text style={styles.muted}>{product.category}</Text>
        <Text style={styles.title}>{product.name}</Text>
        {product.price != null && <Text style={styles.price}>{product.price} ₽</Text>}

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.actionBtn, isFav && styles.favActive]}
            onPress={() => toggleFavorite(product.id)}
          >
            <Text style={isFav ? styles.favTextActive : styles.actionText}>
              {isFav ? '★ В избранном' : '☆ В избранное'}
            </Text>
          </TouchableOpacity>

          {!inWardrobe ? (
            <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
              <Text style={styles.actionText}>+ В гардероб</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.delBtn} onPress={handleDelete}>
              <Text style={styles.delText}>Удалить</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.secTitle}>Описание</Text>
        <Text style={styles.muted}>{product.description || 'Нет описания'}</Text>

        <View style={styles.card}>
          <Text style={styles.muted}>Цвет: {product.color || '—'}</Text>
          <Text style={styles.muted}>Сезон: {product.season || '—'}</Text>
          <Text style={styles.muted}>Размер: {product.size || '—'}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (COLORS) => StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  header: { paddingTop: 55, paddingHorizontal: 20, paddingBottom: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  backBtn: { paddingVertical: 10, paddingHorizontal: 14, backgroundColor: COLORS.white, borderRadius: 10 },
  backText: { color: COLORS.primary, fontWeight: '600' },
  logo: { color: COLORS.primary, letterSpacing: 3 },
  content: { paddingHorizontal: 20, paddingBottom: 40 },
  image: { width: '100%', height: 280, backgroundColor: COLORS.white, borderRadius: 15 },
  placeholder: { width: '100%', height: 280, backgroundColor: COLORS.white, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  muted: { color: COLORS.textSecondary, fontSize: 14, marginTop: 8 },
  title: { color: COLORS.text, fontSize: 24, fontWeight: '600', marginTop: 6 },
  price: { color: COLORS.primary, fontSize: 22, fontWeight: '600', marginTop: 8 },
  row: { flexDirection: 'row', gap: 10, marginTop: 18 },
  actionBtn: { flex: 1, backgroundColor: COLORS.white, padding: 13, borderRadius: 12, alignItems: 'center' },
  favActive: { backgroundColor: COLORS.primary },
  actionText: { color: COLORS.text, fontWeight: '600', fontSize: 13 },
  favTextActive: { color: '#FFF', fontWeight: '600', fontSize: 13 },
  addBtn: { flex: 1, backgroundColor: COLORS.secondary, padding: 13, borderRadius: 12, alignItems: 'center' },
  delBtn: { flex: 1, backgroundColor: '#FDECEC', padding: 13, borderRadius: 12, alignItems: 'center' },
  delText: { color: '#B84A4A', fontWeight: '600', fontSize: 13 },
  secTitle: { color: COLORS.text, fontSize: 18, fontWeight: '600', marginTop: 22 },
  card: { backgroundColor: COLORS.white, borderRadius: 12, padding: 15, marginTop: 18 },
  btn: { backgroundColor: COLORS.primary, padding: 12, borderRadius: 10, marginTop: 15 },
  btnText: { color: '#FFF', fontWeight: '600' },
});
