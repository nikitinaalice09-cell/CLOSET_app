
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Image,
  Alert,
} from 'react-native';

import { COLORS as LIGHT_COLORS } from '../constants/colors';

export default function ProfileScreen({
  onLogout,
  items = [],
  favorites = [],
  onOpenItem,
  onOpenWardrobe,
  userName = 'Пользователь',
  userEmail = '',
  onSaveProfile,
  isDark = false,
  onToggleTheme,
  colors,
}) {
  const C = colors || LIGHT_COLORS;
  const styles = createStyles(C);

  const [activeSection, setActiveSection] = useState('main');
  const [name, setName] = useState(userName);
  const [email, setEmail] = useState(userEmail);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    setName(userName);
    setEmail(userEmail);
  }, [userName, userEmail]);

  const favoriteItems = items.filter(item =>
    favorites.includes(item.id)
  );

  const goBack = () => setActiveSection('main');

  const savePersonalData = () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Ошибка', 'Заполни имя и электронную почту.');
      return;
    }

    onSaveProfile?.({
      name: name.trim(),
      email: email.trim().toLowerCase(),
    });

    Alert.alert('Готово', 'Личные данные сохранены.');
    goBack();
  };

  const renderMenuItem = (title, subtitle, icon, section) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={() => setActiveSection(section)}
    >
      <View style={styles.menuIcon}>
        <Text style={styles.menuIconText}>{icon}</Text>
      </View>

      <View style={styles.menuTextContainer}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  const renderHeader = (title) => (
    <>
      <TouchableOpacity onPress={goBack}>
        <Text style={styles.back}>← Назад</Text>
      </TouchableOpacity>

      <Text style={styles.sectionPageTitle}>{title}</Text>
    </>
  );

  if (activeSection === 'personal') {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {renderHeader('Личные данные')}

          <Text style={styles.label}>Имя</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Твоё имя"
            placeholderTextColor={C.textSecondary}
          />

          <Text style={styles.label}>Электронная почта</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="example@mail.com"
            placeholderTextColor={C.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={savePersonalData}
          >
            <Text style={styles.primaryButtonText}>
              Сохранить изменения
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  if (activeSection === 'wardrobe') {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {renderHeader('Мой гардероб')}

          <View style={styles.infoCard}>
            <Text style={styles.infoNumber}>{items.length}</Text>
            <Text style={styles.infoText}>вещей в гардеробе</Text>
          </View>

          <Text style={styles.description}>
            Здесь ты можешь просматривать, редактировать и удалять
            вещи из своего гардероба.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={onOpenWardrobe}
          >
            <Text style={styles.primaryButtonText}>
              Перейти к гардеробу
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  if (activeSection === 'favorites') {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {renderHeader('Избранное')}

          <Text style={styles.description}>
            Здесь собраны вещи, которые ты сохранила.
          </Text>

          {favoriteItems.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>♡</Text>
              <Text style={styles.emptyTitle}>
                Пока ничего нет
              </Text>
              <Text style={styles.emptyText}>
                Добавляй любимые вещи в избранное, чтобы
                быстро находить их здесь.
              </Text>
            </View>
          ) : (
            <View style={styles.itemsGrid}>
              {favoriteItems.map(item => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.itemCard}
                  onPress={() => onOpenItem?.(item)}
                >
                  {item.image ? (
                    <Image
                      source={{ uri: item.image }}
                      style={styles.itemImage}
                    />
                  ) : (
                    <View style={styles.imagePlaceholder}>
                      <Text style={styles.placeholderText}>
                        Нет фото
                      </Text>
                    </View>
                  )}

                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>
                      {item.name}
                    </Text>
                    <Text style={styles.itemCategory}>
                      {item.category}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    );
  }

  if (activeSection === 'settings') {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {renderHeader('Настройки')}

          <View style={styles.settingItem}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.menuTitle}>Уведомления</Text>
              <Text style={styles.menuSubtitle}>
                Получать уведомления приложения
              </Text>
            </View>

            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{
                false: C.border,
                true: C.primary,
              }}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingTextContainer}>
              <Text style={styles.menuTitle}>Тёмная тема</Text>
              <Text style={styles.menuSubtitle}>
                {isDark
                  ? 'Включена тёмная тема'
                  : 'Включена светлая тема'}
              </Text>
            </View>

            <Switch
              value={isDark}
              onValueChange={onToggleTheme}
              trackColor={{
                false: C.border,
                true: C.primary,
              }}
              thumbColor={C.white}
            />
          </View>

          <Text style={styles.note}>
            Выбранная тема сохраняется автоматически и применяется
            ко всему приложению.
          </Text>
        </View>
      </ScrollView>
    );
  }

  if (activeSection === 'help') {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {renderHeader('Помощь')}

          <Text style={styles.description}>
            Ответы на частые вопросы о приложении CLOSET.
          </Text>

          <View style={styles.helpCard}>
            <Text style={styles.helpQuestion}>
              Как добавить вещь?
            </Text>
            <Text style={styles.helpAnswer}>
              Открой раздел «Гардероб» и нажми кнопку
              «Добавить вещь». Заполни информацию и сохрани её.
            </Text>
          </View>

          <View style={styles.helpCard}>
            <Text style={styles.helpQuestion}>
              Как создать образ?
            </Text>
            <Text style={styles.helpAnswer}>
              Перейди в раздел «Образы», выбери вещи из гардероба
              и сохрани своё сочетание.
            </Text>
          </View>

          <View style={styles.helpCard}>
            <Text style={styles.helpQuestion}>
              Где находятся сохранённые вещи?
            </Text>
            <Text style={styles.helpAnswer}>
              Все отмеченные любимые вещи будут находиться
              в разделе «Избранное».
            </Text>
          </View>

          <View style={styles.helpCard}>
            <Text style={styles.helpQuestion}>
              Как связаться с поддержкой?
            </Text>
            <Text style={styles.helpAnswer}>
              Раздел поддержки пока находится в разработке.
            </Text>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        <Text style={styles.logo}>C L O S E T</Text>

        <Text style={styles.title}>Мой профиль</Text>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {name ? name.charAt(0).toUpperCase() : 'U'}
            </Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{name}</Text>
            <Text style={styles.profileEmail}>
              {email || 'Почта не указана'}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Аккаунт</Text>

        {renderMenuItem(
          'Личные данные',
          'Изменить имя и почту',
          '♙',
          'personal'
        )}

        {renderMenuItem(
          'Мой гардероб',
          'Управление вещами',
          '▤',
          'wardrobe'
        )}

        {renderMenuItem(
          'Избранное',
          'Сохранённые вещи',
          '♡',
          'favorites'
        )}

        <Text style={styles.sectionTitle}>Приложение</Text>

        {renderMenuItem(
          'Настройки',
          'Уведомления и тема',
          '⚙',
          'settings'
        )}

        {renderMenuItem(
          'Помощь',
          'Вопросы и поддержка',
          '?',
          'help'
        )}

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => {
            Alert.alert(
              'Выход',
              'Ты действительно хочешь выйти из аккаунта?',
              [
                { text: 'Отмена', style: 'cancel' },
                {
                  text: 'Выйти',
                  style: 'destructive',
                  onPress: onLogout,
                },
              ]
            );
          }}
        >
          <Text style={styles.logoutText}>Выйти из аккаунта</Text>
        </TouchableOpacity>

        <Text style={styles.version}>CLOSET · Версия 1.0</Text>
      </View>
    </ScrollView>
  );
}

function createStyles(COLORS) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    content: {
      paddingHorizontal: 22,
      paddingTop: 55,
      paddingBottom: 35,
    },
    logo: {
      fontSize: 15,
      letterSpacing: 4,
      color: COLORS.primary,
      marginBottom: 25,
    },
    title: {
      fontSize: 27,
      fontWeight: '600',
      color: COLORS.text,
      marginBottom: 25,
    },
    profileCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.white,
      padding: 18,
      borderRadius: 14,
      marginBottom: 28,
    },
    avatar: {
      width: 55,
      height: 55,
      borderRadius: 28,
      backgroundColor: COLORS.secondary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    avatarText: {
      fontSize: 23,
      color: COLORS.primary,
      fontWeight: '600',
    },
    profileInfo: {
      marginLeft: 15,
      flex: 1,
    },
    profileName: {
      fontSize: 17,
      fontWeight: '600',
      color: COLORS.text,
    },
    profileEmail: {
      fontSize: 13,
      color: COLORS.textSecondary,
      marginTop: 5,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: COLORS.text,
      marginBottom: 12,
      marginTop: 10,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.white,
      borderRadius: 12,
      padding: 15,
      marginBottom: 10,
    },
    menuIcon: {
      width: 40,
      height: 40,
      backgroundColor: COLORS.secondary,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    menuIconText: {
      fontSize: 20,
      color: COLORS.primary,
    },
    menuTextContainer: {
      flex: 1,
      marginLeft: 13,
    },
    menuTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: COLORS.text,
    },
    menuSubtitle: {
      fontSize: 12,
      color: COLORS.textSecondary,
      marginTop: 4,
    },
    arrow: {
      fontSize: 25,
      color: COLORS.textSecondary,
    },
    back: {
      color: COLORS.primary,
      fontSize: 15,
      marginBottom: 25,
    },
    sectionPageTitle: {
      fontSize: 25,
      fontWeight: '600',
      color: COLORS.text,
      marginBottom: 25,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: COLORS.text,
      marginBottom: 9,
      marginTop: 18,
    },
    input: {
      backgroundColor: COLORS.white,
      borderWidth: 1,
      borderColor: COLORS.border,
      borderRadius: 11,
      padding: 14,
      fontSize: 14,
      color: COLORS.text,
    },
    primaryButton: {
      backgroundColor: COLORS.primary,
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 25,
    },
    primaryButtonText: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '600',
    },
    infoCard: {
      backgroundColor: COLORS.white,
      padding: 20,
      borderRadius: 14,
      alignItems: 'center',
    },
    infoNumber: {
      fontSize: 30,
      fontWeight: '600',
      color: COLORS.primary,
    },
    infoText: {
      fontSize: 13,
      color: COLORS.textSecondary,
      marginTop: 5,
    },
    description: {
      color: COLORS.textSecondary,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: 18,
    },
    empty: {
      alignItems: 'center',
      paddingVertical: 45,
      paddingHorizontal: 15,
    },
    emptyIcon: {
      fontSize: 48,
      color: COLORS.primary,
    },
    emptyTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: COLORS.text,
      marginTop: 15,
    },
    emptyText: {
      fontSize: 13,
      color: COLORS.textSecondary,
      textAlign: 'center',
      lineHeight: 20,
      marginTop: 8,
    },
    itemsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    itemCard: {
      width: '48%',
      backgroundColor: COLORS.white,
      borderRadius: 12,
      overflow: 'hidden',
      marginBottom: 14,
    },
    itemImage: {
      width: '100%',
      height: 155,
    },
    imagePlaceholder: {
      height: 155,
      backgroundColor: COLORS.secondary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    placeholderText: {
      color: COLORS.textSecondary,
    },
    itemInfo: {
      padding: 10,
    },
    itemName: {
      fontSize: 13,
      fontWeight: '600',
      color: COLORS.text,
    },
    itemCategory: {
      fontSize: 12,
      color: COLORS.textSecondary,
      marginTop: 4,
    },
    settingItem: {
      backgroundColor: COLORS.white,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    settingTextContainer: {
      flex: 1,
      marginRight: 10,
    },
    note: {
      fontSize: 12,
      color: COLORS.textSecondary,
      lineHeight: 19,
      marginTop: 10,
    },
    helpCard: {
      backgroundColor: COLORS.white,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    helpQuestion: {
      fontSize: 15,
      fontWeight: '600',
      color: COLORS.text,
      marginBottom: 8,
    },
    helpAnswer: {
      fontSize: 13,
      color: COLORS.textSecondary,
      lineHeight: 20,
    },
    logoutButton: {
      borderWidth: 1,
      borderColor: COLORS.error,
      borderRadius: 12,
      padding: 15,
      alignItems: 'center',
      marginTop: 28,
    },
    logoutText: {
      color: COLORS.error,
      fontSize: 14,
      fontWeight: '600',
    },
    version: {
      color: COLORS.textSecondary,
      fontSize: 11,
      textAlign: 'center',
      marginTop: 22,
    },
  });
}
