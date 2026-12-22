
import { create } from 'zustand';

import {
  getProducts,
  getCategories,
  searchProducts,
  getProductById,
  getProductsByCategory,
} from '../api/productsApi';

export const useProductsStore = create((set, get) => ({
  products: [],
  categories: [],
  selectedProduct: null,

  isLoading: false,
  isSearching: false,
  error: null,

  // Загрузка каталога
  loadProducts: async () => {
    set({ isLoading: true, error: null });

    try {
      const products = await getProducts(30);

      set({
        products,
        isLoading: false,
        error: null,
      });

      return products;
    } catch (error) {
      console.log('Ошибка загрузки каталога:', error);

      set({
        isLoading: false,
        error: error.message || 'Не удалось загрузить каталог.',
      });

      return [];
    }
  },

  // Загрузка категорий
  loadCategories: async () => {
    try {
      const categories = await getCategories();

      set({ categories });

      return categories;
    } catch (error) {
      console.log('Ошибка загрузки категорий:', error);

      set({
        error: error.message || 'Не удалось загрузить категории.',
      });

      return [];
    }
  },

  // Поиск товаров
  search: async (query) => {
    if (!query.trim()) {
      return get().loadProducts();
    }

    set({
      isSearching: true,
      error: null,
    });

    try {
      const products = await searchProducts(query);

      set({
        products,
        isSearching: false,
        error: null,
      });

      return products;
    } catch (error) {
      console.log('Ошибка поиска:', error);

      set({
        isSearching: false,
        error: error.message || 'Ошибка поиска товаров.',
      });

      return [];
    }
  },

  // Фильтрация по категории
  loadCategory: async (category) => {
    set({
      isLoading: true,
      error: null,
    });

    try {
      const products = await getProductsByCategory(category);

      set({
        products,
        isLoading: false,
        error: null,
      });

      return products;
    } catch (error) {
      console.log('Ошибка загрузки категории:', error);

      set({
        isLoading: false,
        error: error.message || 'Не удалось загрузить категорию.',
      });

      return [];
    }
  },

  // Получение одного товара
  loadProduct: async (id) => {
    set({
      isLoading: true,
      error: null,
    });

    try {
      const product = await getProductById(id);

      set({
        selectedProduct: product,
        isLoading: false,
        error: null,
      });

      return product;
    } catch (error) {
      console.log('Ошибка получения товара:', error);

      set({
        isLoading: false,
        error: error.message || 'Не удалось загрузить информацию о товаре.',
      });

      return null;
    }
  },

  // Очистка выбранного товара
  clearSelectedProduct: () => {
    set({ selectedProduct: null });
  },

  // Очистка ошибки
  clearError: () => {
    set({ error: null });
  },
}));
