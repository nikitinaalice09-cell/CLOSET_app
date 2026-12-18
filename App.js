
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';

import AppNavigator from './navigation/AppNavigator';

import {
  ThemeContext,
  lightColors,
  darkColors,
} from './constants/ThemeContext';

const ITEMS_KEY = '@closet_items';
const OUTFITS_KEY = '@closet_outfits';
const FAVORITES_KEY = '@closet_favorites';
const PROFILE_KEY = '@closet_profile';
const THEME_KEY = '@closet_dark_theme';

export default function App() {
  const [items, setItems] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const [userProfile, setUserProfile] = useState({
    name: 'Пользователь',
    email: '',
  });

  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedOutfit, setSelectedOutfit] = useState(null);

  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const colors = isDark ? darkColors : lightColors;

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedItems = await AsyncStorage.getItem(ITEMS_KEY);
        const savedOutfits = await AsyncStorage.getItem(OUTFITS_KEY);
        const savedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);
        const savedProfile = await AsyncStorage.getItem(PROFILE_KEY);
        const savedTheme = await AsyncStorage.getItem(THEME_KEY);

        if (savedItems !== null) setItems(JSON.parse(savedItems));
        if (savedOutfits !== null) setOutfits(JSON.parse(savedOutfits));
        if (savedFavorites !== null) setFavorites(JSON.parse(savedFavorites));
        if (savedProfile !== null) setUserProfile(JSON.parse(savedProfile));
        if (savedTheme !== null) setIsDark(JSON.parse(savedTheme));
      } catch (error) {
        console.log('Ошибка загрузки данных:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const saveData = async () => {
      try {
        await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(items));
        await AsyncStorage.setItem(OUTFITS_KEY, JSON.stringify(outfits));
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
      } catch (error) {
        console.log('Ошибка сохранения данных:', error);
      }
    };

    saveData();
  }, [items, outfits, favorites, userProfile, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;

    AsyncStorage.setItem(THEME_KEY, JSON.stringify(isDark))
      .catch(error => console.log('Ошибка сохранения темы:', error));
  }, [isDark, isLoaded]);

  const handleLogin = (account) => {
    setUserProfile({
      name: account.name,
      email: account.email,
    });
  };

  const handleToggleTheme = () => {
    setIsDark(previous => !previous);
  };

  const handleSaveItem = async (item) => {
    try {
      const updatedItems = [...items, item];

      await AsyncStorage.setItem(
        ITEMS_KEY,
        JSON.stringify(updatedItems)
      );

      setItems(updatedItems);
      return true;
    } catch (error) {
      console.log('Ошибка сохранения вещи:', error);
      return false;
    }
  };

  const handleUpdateItem = (updatedItem) => {
    setItems(previousItems =>
      previousItems.map(item =>
        item.id === updatedItem.id ? updatedItem : item
      )
    );

    setSelectedItem(updatedItem);
  };

  const handleDeleteItem = (itemId) => {
    setItems(previousItems =>
      previousItems.filter(item => item.id !== itemId)
    );

    setFavorites(previousFavorites =>
      previousFavorites.filter(id => id !== itemId)
    );

    setSelectedItem(null);
  };

  const handleToggleFavorite = (itemId) => {
    setFavorites(previousFavorites => {
      if (previousFavorites.includes(itemId)) {
        return previousFavorites.filter(id => id !== itemId);
      }

      return [...previousFavorites, itemId];
    });
  };

  const handleSaveProfile = (profile) => {
    setUserProfile(profile);
  };

  const handleSaveOutfit = (outfit) => {
    setOutfits(previousOutfits => {
      const exists = previousOutfits.some(
        item => item.id === outfit.id
      );

      if (exists) {
        return previousOutfits.map(item =>
          item.id === outfit.id ? outfit : item
        );
      }

      return [...previousOutfits, outfit];
    });

    setSelectedOutfit(null);
  };

  const handleDeleteOutfit = (outfitId) => {
    setOutfits(previousOutfits =>
      previousOutfits.filter(outfit => outfit.id !== outfitId)
    );
  };

  const navigationTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),

    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.white,
      text: colors.text,
      border: colors.border,
      notification: colors.primary,
    },
  };

  if (!isLoaded) {
    return (
      <View
        style={[
          styles.loading,
          { backgroundColor: colors.background },
        ]}
      >
        <ActivityIndicator size="large" color={colors.primary} />

        <Text
          style={[
            styles.loadingText,
            { color: colors.textSecondary },
          ]}
        >
          Загружаем CLOSET...
        </Text>
      </View>
    );
  }

  return (
    <ThemeContext.Provider value={{ isDark, colors }}>
      <NavigationContainer theme={navigationTheme}>
        <AppNavigator
          items={items}
          outfits={outfits}
          favorites={favorites}
          userProfile={userProfile}
          isDark={isDark}
          colors={colors}
          onLogin={handleLogin}
          onToggleTheme={handleToggleTheme}
          onSaveProfile={handleSaveProfile}
          onSaveItem={handleSaveItem}
          onUpdateItem={handleUpdateItem}
          onDeleteItem={handleDeleteItem}
          onToggleFavorite={handleToggleFavorite}
          onSaveOutfit={handleSaveOutfit}
          onDeleteOutfit={handleDeleteOutfit}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
          selectedOutfit={selectedOutfit}
          setSelectedOutfit={setSelectedOutfit}
        />
      </NavigationContainer>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
});
