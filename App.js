
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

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

import { useUserStore } from './store/useUserStore';
import { useWardrobeStore } from './store/useWardrobeStore';

export default function App() {
  // Данные пользователя
  const userProfile = useUserStore(state => state.userProfile);
  const isDark = useUserStore(state => state.isDark);
  const userHydrated = useUserStore(state => state.hasHydrated);
  const toggleTheme = useUserStore(state => state.toggleTheme);
  const updateProfile = useUserStore(state => state.updateProfile);

  // Данные гардероба
  const items = useWardrobeStore(state => state.items);
  const outfits = useWardrobeStore(state => state.outfits);
  const favorites = useWardrobeStore(state => state.favorites);

  const wardrobeHydrated = useWardrobeStore(
    state => state.hasHydrated
  );

  const loadItems = useWardrobeStore(state => state.loadItems);
  const addItem = useWardrobeStore(state => state.addItem);
  const updateItem = useWardrobeStore(state => state.updateItem);
  const deleteItem = useWardrobeStore(state => state.deleteItem);
  const toggleFavorite = useWardrobeStore(
    state => state.toggleFavorite
  );
  const saveOutfit = useWardrobeStore(state => state.saveOutfit);
  const deleteOutfit = useWardrobeStore(
    state => state.deleteOutfit
  );

  // Временные данные навигации
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [isReady, setIsReady] = useState(false);

  const colors = isDark ? darkColors : lightColors;

  // Загрузка данных
  useEffect(() => {
    if (!userHydrated || !wardrobeHydrated) {
      return;
    }

    const initializeApp = async () => {
      try {
        await loadItems();
      } catch (error) {
        console.log('Ошибка загрузки гардероба:', error);
      } finally {
        setIsReady(true);
      }
    };

    initializeApp();
  }, [userHydrated, wardrobeHydrated, loadItems]);

  // Вход пользователя
  const handleLogin = (account) => {
    updateProfile({
      name: account.name,
      email: account.email,
    });

    useUserStore.setState({
      isAuthenticated: true,
    });
  };

  // Сохранение вещи
  const handleSaveItem = async (item) => {
    try {
      return await addItem(item);
    } catch (error) {
      console.log('Ошибка добавления вещи:', error);
      return false;
    }
  };

  // Обновление вещи
  const handleUpdateItem = async (updatedItem) => {
    try {
      const result = await updateItem(updatedItem);
      setSelectedItem(updatedItem);
      return result;
    } catch (error) {
      console.log('Ошибка изменения вещи:', error);
      return false;
    }
  };

  // Удаление вещи
  const handleDeleteItem = async (itemId) => {
    try {
      await deleteItem(itemId);
      setSelectedItem(null);
      return true;
    } catch (error) {
      console.log('Ошибка удаления вещи:', error);
      return false;
    }
  };

  // Избранное
  const handleToggleFavorite = (itemId) => {
    toggleFavorite(itemId);
  };

  // Сохранение профиля
  const handleSaveProfile = (profile) => {
    updateProfile(profile);
  };

  // Сохранение образа
  const handleSaveOutfit = async (outfit) => {
    try {
      const result = await saveOutfit(outfit);
      return result;
    } catch (error) {
      console.log('Ошибка сохранения образа:', error);
      return false;
    }
  };

  // Удаление образа
  const handleDeleteOutfit = async (outfitId) => {
    try {
      await deleteOutfit(outfitId);
      return true;
    } catch (error) {
      console.log('Ошибка удаления образа:', error);
      return false;
    }
  };

  // Выход из аккаунта
  const handleLogout = () => {
    useUserStore.getState().logout();
  };

  // Тема навигации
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

  // Экран загрузки
  if (!isReady) {
    return (
      <View
        style={[
          styles.loading,
          { backgroundColor: colors.background },
        ]}
      >
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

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
          onToggleTheme={toggleTheme}
          onSaveProfile={handleSaveProfile}
          onSaveItem={handleSaveItem}
          onUpdateItem={handleUpdateItem}
          onDeleteItem={handleDeleteItem}
          onToggleFavorite={handleToggleFavorite}
          onSaveOutfit={handleSaveOutfit}
          onDeleteOutfit={handleDeleteOutfit}
          onLogout={handleLogout}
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
