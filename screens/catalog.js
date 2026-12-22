import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, Image, ScrollView,
  TouchableOpacity, ActivityIndicator, StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useThemeColors } from '../constants/ThemeContext';
import { useClosetApiStore } from '../store/useClosetApiStore';
import { useWardrobeStore } from '../store/useWardrobeStore';

export default function CatalogScreen() {
  const navigation = useNavigation();
  const { colors: COLORS } = useThemeColors();
  const styles = createStyles(COLORS);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const { products, loading, error, loadProducts } = useClosetApiStore();
  const { items, favorites, loadItems } = useWardrobeStore();

  useEffect(() => {
    loadProducts();
    if (items.length === 0) loadItems();
  }, []);

  const search = query.toLowerCase();

  const localList = items.filter((i) =>
    i.name?.toLowerCase().includes(search) ||
    i.category?.toLowerCase().includes(search)
  );

  const apiList = products.filter((i) => {
    const matchText = i.name?.toLowerCase().includes(search) || i.category?.toLowerCase().includes(search);
    const matchCat = !category || i.category === category;
    return matchText && matchCat;
  });

  const categories = [...new Set(products.map((i) => i.category))];

  const openDetails = (product) => {
    navigation.navigate('ProductDetails', { product });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>C L O S E T</Text>
        <Text style={styles.heading}>Каталог</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Поиск одежды..."
        placeholderTextColor={COLORS.textSecondary}
        value={query}
        onChangeText={setQuery}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Каталог одежды ({localList.length})</Text>
        <View style={styles.grid}>
          {localList.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card} onPress={() => openDetails(item)}>
              {item.image ? (
                <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
              ) : (
                <View style={styles.placeholder}><Text style={styles.muted}>{item.name}</Text></View>
              )}
              <Text style={styles.muted}>{item.category} {favorites.includes(item.id) ? '★' : ''}</Text>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.price}>Размер: {item.size}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Библиотека CLOSET ({apiList.length})</Text>

        {loading && products.length === 0 ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ margin: 20 }} />
        ) : error && products.length === 0 ? (
          <TouchableOpacity style={styles.btn} onPress={loadProducts}>
            <Text style={styles.btnText}>Ошибка. Повторить</Text>
          </TouchableOpacity>
        ) : (
          <>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cats}>
              <TouchableOpacity
                style={[styles.catBtn, category === '' && styles.catActive]}
                onPress={() => setCategory('')}
              >
                <Text style={category === '' ? styles.catTextActive : styles.catText}>Все</Text>
              </TouchableOpacity>
              {categories.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[styles.catBtn, category === c && styles.catActive]}
                  onPress={() => setCategory(c)}
                >
                  <Text style={category === c ? styles.catTextActive : styles.catText}>{c}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.grid}>
              {apiList.map((item) => (
                <TouchableOpacity key={item.id} style={styles.card} onPress={() => openDetails(item)}>
                  {item.image ? (
                    <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
                  ) : (
                    <View style={styles.placeholder}><Text style={styles.muted}>{item.name}</Text></View>
                  )}
                  <Text style={styles.muted}>{item.category}</Text>
                  <Text style={styles.title}>{item.name}</Text>
                  <Text style={styles.price}>{item.price} ₽</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const createStyles = (COLORS) => StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, paddingTop: 55 },
  header: { paddingHorizontal: 20, marginBottom: 15 },
  logo: { color: COLORS.primary, fontSize: 14, letterSpacing: 4, marginBottom: 10 },
  heading: { color: COLORS.text, fontSize: 26, fontWeight: '600' },
  search: {
    backgroundColor: COLORS.white, marginHorizontal: 20, borderRadius: 12,
    padding: 12, color: COLORS.text, marginBottom: 15,
  },
  content: { paddingHorizontal: 15, paddingBottom: 40 },
  sectionTitle: { color: COLORS.text, fontSize: 19, fontWeight: '600', marginBottom: 12 },
  divider: { height: 1, backgroundColor: COLORS.secondary, marginVertical: 20 },
  cats: { maxHeight: 45, marginBottom: 12 },
  catBtn: { backgroundColor: COLORS.white, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, marginRight: 8 },
  catActive: { backgroundColor: COLORS.primary },
  catText: { color: COLORS.text, fontSize: 12 },
  catTextActive: { color: '#FFF', fontSize: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: COLORS.white, borderRadius: 14, padding: 10, marginBottom: 14 },
  image: { width: '100%', height: 140, borderRadius: 10, backgroundColor: COLORS.background },
  placeholder: { width: '100%', height: 140, borderRadius: 10, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center', padding: 8 },
  muted: { color: COLORS.textSecondary, fontSize: 11, marginTop: 6 },
  title: { color: COLORS.text, fontSize: 13, fontWeight: '500', marginTop: 4 },
  price: { color: COLORS.primary, fontSize: 14, fontWeight: '600', marginTop: 6 },
  btn: { backgroundColor: COLORS.primary, padding: 12, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: '600' },
});
