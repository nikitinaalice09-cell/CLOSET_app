
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'closet-user-store';

const LEGACY_KEYS = {
  accounts: '@closet_accounts',
  profile: '@closet_profile',
  theme: '@closet_dark_theme',
};

const migrationStorage = {
  getItem: async (name) => {
    const savedData = await AsyncStorage.getItem(name);

    if (savedData !== null) {
      return savedData;
    }

    try {
      const accountsData = await AsyncStorage.getItem(LEGACY_KEYS.accounts);
      const profileData = await AsyncStorage.getItem(LEGACY_KEYS.profile);
      const themeData = await AsyncStorage.getItem(LEGACY_KEYS.theme);

      return JSON.stringify({
        state: {
          accounts: accountsData ? JSON.parse(accountsData) : [],
          userProfile: profileData
            ? JSON.parse(profileData)
            : { name: 'Пользователь', email: '' },
          isDark: themeData ? JSON.parse(themeData) : false,
          isAuthenticated: false,
        },
        version: 0,
      });
    } catch (error) {
      console.log('Ошибка переноса данных пользователя:', error);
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

export const useUserStore = create(
  persist(
    (set, get) => ({
      accounts: [],

      userProfile: {
        name: 'Пользователь',
        email: '',
      },

      isAuthenticated: false,
      isDark: false,
      hasHydrated: false,

      // Регистрация
      register: async (account) => {
        await new Promise(resolve => setTimeout(resolve, 500));

        const name = account.name.trim();
        const email = account.email.trim().toLowerCase();
        const password = account.password;

        const existingAccount = get().accounts.find(
          item => item.email.trim().toLowerCase() === email
        );

        if (existingAccount) {
          return {
            success: false,
            message: 'Аккаунт с такой почтой уже существует.',
          };
        }

        const newAccount = {
          id: Date.now().toString(),
          name,
          email,
          password,
        };

        set(state => ({
          accounts: [...state.accounts, newAccount],
          userProfile: {
            name,
            email,
          },
          isAuthenticated: true,
        }));

        return {
          success: true,
          account: newAccount,
        };
      },

      // Вход
      login: async (email, password) => {
        await new Promise(resolve => setTimeout(resolve, 500));

        const cleanEmail = email.trim().toLowerCase();

        const account = get().accounts.find(
          item =>
            item.email.trim().toLowerCase() === cleanEmail &&
            item.password === password
        );

        if (!account) {
          return {
            success: false,
            message: 'Почта или пароль указаны неверно.',
          };
        }

        set({
          userProfile: {
            name: account.name,
            email: account.email,
          },
          isAuthenticated: true,
        });

        return {
          success: true,
          account,
        };
      },

      // Обновление профиля
      updateProfile: (profile) => {
        const updatedProfile = {
          name: profile.name.trim(),
          email: profile.email.trim().toLowerCase(),
        };

        set(state => ({
          userProfile: updatedProfile,

          accounts: state.accounts.map(account =>
            account.email === state.userProfile.email
              ? {
                  ...account,
                  name: updatedProfile.name,
                  email: updatedProfile.email,
                }
              : account
          ),
        }));
      },

      // Выход
      logout: () => {
        set({
          isAuthenticated: false,
          userProfile: {
            name: 'Пользователь',
            email: '',
          },
        });
      },

      // Переключение темы
      toggleTheme: () => {
        set(state => ({
          isDark: !state.isDark,
        }));
      },
    }),

    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => migrationStorage),

      partialize: state => ({
        accounts: state.accounts,
        userProfile: state.userProfile,
        isAuthenticated: state.isAuthenticated,
        isDark: state.isDark,
      }),

      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.log('Ошибка загрузки хранилища пользователя:', error);
        }

        useUserStore.setState({
          hasHydrated: true,
        });
      },
    }
  )
);
