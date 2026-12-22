import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CLOSET_API_URL =
  'https://heroic-longma-6ed8d8.netlify.app/api/clothes';

const STORAGE_KEY = 'closet-api-products';

export const useClosetApiStore = create((set, get) => ({
  products: [],
  loading: false,
  error: '',
  isOffline: false,
  initialized: false,

  loadProducts: async () => {
    if (get().loading) return;

    set({ loading: true, error: '' });

    let cachedProducts = [];

    try {
      const savedData = await AsyncStorage.getItem(STORAGE_KEY);

      if (savedData) {
        cachedProducts = JSON.parse(savedData);

        if (Array.isArray(cachedProducts)) {
          set({
            products: cachedProducts,
            isOffline: true,
            initialized: true,
          });
        }
      }
    } catch (error) {
      console.log('Ошибка чтения кэша:', error);
    }

    try {
      const response = await fetch(CLOSET_API_URL);

      if (!response.ok) {
        throw new Error('Не удалось получить данные с сервера.');
      }

      const data = await response.json();

      if (!Array.isArray(data.products)) {
        throw new Error('Неверный формат данных сервера.');
      }

      set({
        products: data.products,
        isOffline: false,
        initialized: true,
        error: '',
      });

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data.products)
      );
    } catch (error) {
      console.log('Ошибка загрузки библиотеки:', error);

      if (cachedProducts.length > 0) {
        set({
          products: cachedProducts,
          isOffline: true,
          initialized: true,
        });
      } else {
        set({
          error: 'Не удалось загрузить библиотеку. Проверьте подключение к интернету.',
          isOffline: true,
          initialized: true,
        });
      }
    } finally {
      set({ loading: false });
    }
  },
}));