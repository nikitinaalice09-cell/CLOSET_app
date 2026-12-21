
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import { useThemeColors } from '../constants/ThemeContext';
import { useUserStore } from '../store/useUserStore';

import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';

export default function LoginScreen({ onLogin }) {
  const { colors } = useThemeColors();

  const register = useUserStore(state => state.register);
  const login = useUserStore(state => state.login);

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      Alert.alert('Ошибка', 'Заполни почту и пароль.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      Alert.alert('Ошибка', 'Введи корректную электронную почту.');
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Ошибка',
        'Пароль должен содержать не менее 6 символов.'
      );
      return;
    }

    if (isRegister) {
      if (!name.trim()) {
        Alert.alert('Ошибка', 'Введи своё имя.');
        return;
      }

      if (password !== confirmPassword) {
        Alert.alert('Ошибка', 'Пароли не совпадают.');
        return;
      }
    }

    setLoading(true);

    try {
      let result;

      if (isRegister) {
        result = await register({
          name: name.trim(),
          email: cleanEmail,
          password,
        });

        if (!result.success) {
          Alert.alert(
            'Аккаунт уже существует',
            result.message
          );
          return;
        }

        Alert.alert(
          'Регистрация завершена',
          'Аккаунт успешно создан.',
          [
            {
              text: 'Продолжить',
              onPress: () => onLogin(result.account),
            },
          ]
        );
      } else {
        result = await login(cleanEmail, password);

        if (!result.success) {
          Alert.alert(
            'Не удалось войти',
            result.message
          );
          return;
        }

        onLogin(result.account);
      }
    } catch (error) {
      console.log('Ошибка авторизации:', error);

      Alert.alert(
        'Ошибка',
        `Не удалось выполнить операцию: ${error?.message || String(error)}`
      );
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsRegister(!isRegister);
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>

          <Text style={[styles.logo, { color: colors.primary }]}>
            CLOSET
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: colors.textSecondary },
            ]}
          >
            Твой гардероб. Твой стиль.
          </Text>

          <Text style={[styles.title, { color: colors.text }]}>
            {isRegister ? 'Регистрация' : 'Вход'}
          </Text>

          <Text
            style={[
              styles.description,
              { color: colors.textSecondary },
            ]}
          >
            {isRegister
              ? 'Создай аккаунт, чтобы пользоваться CLOSET'
              : 'Войди в свой аккаунт CLOSET'}
          </Text>

          {isRegister && (
            <AppInput
              label="Имя"
              value={name}
              onChangeText={setName}
              placeholder="Введи своё имя"
              autoCapitalize="words"
              editable={!loading}
            />
          )}

          <AppInput
            label="Электронная почта"
            value={email}
            onChangeText={setEmail}
            placeholder="example@mail.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!loading}
          />

          <AppInput
            label="Пароль"
            value={password}
            onChangeText={setPassword}
            placeholder="Минимум 6 символов"
            isPassword
            editable={!loading}
          />

          {isRegister && (
            <AppInput
              label="Повтори пароль"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Повтори пароль"
              isPassword
              editable={!loading}
            />
          )}

          <AppButton
            title={
              isRegister
                ? 'Зарегистрироваться'
                : 'Войти'
            }
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            variant="primary"
            size="lg"
            style={styles.mainButton}
          />

          <AppButton
            title={
              isRegister
                ? 'Уже есть аккаунт? Войти'
                : 'Нет аккаунта? Зарегистрироваться'
            }
            onPress={switchMode}
            disabled={loading}
            variant="outline"
            size="md"
            style={styles.switchButton}
          />

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },

  content: {
    width: '100%',
  },

  logo: {
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 5,
  },

  subtitle: {
    textAlign: 'center',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 40,
  },

  title: {
    fontSize: 27,
    fontWeight: '600',
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    marginBottom: 25,
  },

  mainButton: {
    marginTop: 8,
  },

  switchButton: {
    marginTop: 12,
  },
});
