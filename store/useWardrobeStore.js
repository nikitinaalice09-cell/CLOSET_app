
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { mockClothes } from '../data/mockClothes';

const STORAGE_KEY = 'closet-wardrobe-store';

const migrationStorage = {
  getItem: async (name) => {
    const savedData = await AsyncStorage.getItem(name);

    if (savedData !== null) {
      return savedData;
    }

    try {
      const items = await AsyncStorage.getItem('@closet_items');
      const outfits = await AsyncStorage.getItem('@closet_outfits');
      const favorites = await AsyncStorage.getItem('@closet_favorites');

      return JSON.stringify({
        state: {
          items: items ? JSON.parse(items) : [],
          outfits: outfits ? JSON.parse(outfits) : [],
          favorites: favorites ? JSON.parse(favorites) : [],
        },
        version: 0,
      });
    } catch (error) {
      console.log('Ошибка переноса данных гардероба:', error);
      return null;
    }
  },

  setItem: async (name, value) => {
    await AsyncStorage.setItem(name, value);
  },

  removeItem: async (name) => {
    await AsyncStorage.removeItem(name);
  },
};

const wait = (ms = 300) =>
  new Promise(resolve => setTimeout(resolve, ms));

export const useWardrobeStore = create(
  persist(
    (set, get) => ({
      items: [],
      outfits: [],
      favorites: [],
      isLoading: false,
      hasHydrated: false,

      // Загрузка вещей
      loadItems: async () => {
        set({ isLoading: true });

        try {
          await wait();

          const currentItems = get().items;

          if (currentItems.length < 30) {
            const existingIds = new Set(
              currentItems.map(item => item.id)
            );

            const missingItems = mockClothes.filter(
              item => !existingIds.has(item.id)
            );

            set({
              items: [...currentItems, ...missingItems],
            });
          }

          return get().items;
        } finally {
          set({ isLoading: false });
        }
      },

      // Добавление вещи
      addItem: async (item) => {
        set({ isLoading: true });

        try {
          await wait();

          const exists = get().items.some(
            existing => existing.id === item.id
          );

          if (exists) {
            return false;
          }

          set(state => ({
            items: [...state.items, item],
          }));

          return true;
        } finally {
          set({ isLoading: false });
        }
      },

      // Изменение вещи
      updateItem: async (updatedItem) => {
        set({ isLoading: true });

        try {
          await wait();

          set(state => ({
            items: state.items.map(item =>
              item.id === updatedItem.id ? updatedItem : item
            ),
          }));

          return true;
        } finally {
          set({ isLoading: false });
        }
      },

      // Удаление вещи
      deleteItem: async (itemId) => {
        set({ isLoading: true });

        try {
          await wait();

          set(state => ({
            items: state.items.filter(
              item => item.id !== itemId
            ),
            favorites: state.favorites.filter(
              id => id !== itemId
            ),
          }));

          return true;
        } finally {
          set({ isLoading: false });
        }
      },

      // Избранное
      toggleFavorite: (itemId) => {
        set(state => ({
          favorites: state.favorites.includes(itemId)
            ? state.favorites.filter(id => id !== itemId)
            : [...state.favorites, itemId],
        }));
      },

      // Сохранение образа
      saveOutfit: async (outfit) => {
        set({ isLoading: true });

        try {
          await wait();

          set(state => {
            const exists = state.outfits.some(
              item => item.id === outfit.id
            );

            return {
              outfits: exists
                ? state.outfits.map(item =>
                    item.id === outfit.id ? outfit : item
                  )
                : [...state.outfits, outfit],
            };
          });

          return true;
        } finally {
          set({ isLoading: false });
        }
      },

      // Удаление образа
      deleteOutfit: async (outfitId) => {
        set({ isLoading: true });

        try {
          await wait();

          set(state => ({
            outfits: state.outfits.filter(
              outfit => outfit.id !== outfitId
            ),
          }));

          return true;
        } finally {
          set({ isLoading: false });
        }
      },
    }),

    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => migrationStorage),

      partialize: state => ({
        items: state.items,
        outfits: state.outfits,
        favorites: state.favorites,
      }),

      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.log('Ошибка загрузки гардероба:', error);
        }

        useWardrobeStore.setState({
          hasHydrated: true,
        });
      },
    }
  )
);
