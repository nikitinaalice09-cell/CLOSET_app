
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../constants/colors';

import HomeScreen from '../screens/hello';
import WardrobeScreen from '../screens/garderob';
import CreateScreen from '../screens/create';
import ProfileScreen from '../screens/profile';
import UIKitScreen from '../screens/UIKitScreen';
import CatalogScreen from '../screens/catalog';

const Tab = createBottomTabNavigator();

export default function MainTabs({
  items = [],
  outfits = [],
  favorites = [],
  userProfile = { name: 'Пользователь', email: '' },
  isDark,
  colors = COLORS,
  onToggleTheme,
  onSaveProfile,
  onSaveItem,
  onUpdateItem,
  onDeleteItem,
  onToggleFavorite,
  onSaveOutfit,
  onDeleteOutfit,
  onLogout,
  setSelectedItem,
  setSelectedOutfit,
}) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,

        tabBarStyle: {
          backgroundColor: colors.white,
          height: 64,
          paddingTop: 5,
          paddingBottom: 5,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          elevation: 6,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 5,
        },

        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
        },

        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Главная') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Гардероб') {
            iconName = focused ? 'shirt' : 'shirt-outline';
          } else if (route.name === 'Образы') {
            iconName = focused ? 'color-palette' : 'color-palette-outline';
          } else if (route.name === 'Каталог') {
            iconName = focused ? 'storefront' : 'storefront-outline';
          } else if (route.name === 'Профиль') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = focused ? 'construct' : 'construct-outline';
          }

          return (
            <Ionicons name={iconName} size={size} color={color} />
          );
        },
      })}
    >
      <Tab.Screen name="Главная">
        {({ navigation }) => {
          const rootNavigation = navigation.getParent();

          return (
            <HomeScreen
              items={items}
              onOpenWardrobe={() => navigation.navigate('Гардероб')}
              onAddItem={() => rootNavigation?.navigate('AddItem')}
              onCreateOutfit={() => rootNavigation?.navigate('AddOutfit')}
              onOpenItem={(item) => {
                setSelectedItem(item);
                rootNavigation?.navigate('ItemDetails');
              }}
            />
          );
        }}
      </Tab.Screen>

      <Tab.Screen name="Гардероб">
        {({ navigation }) => {
          const rootNavigation = navigation.getParent();

          return (
            <WardrobeScreen
              items={items}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
              onEditItem={(item) => {
                setSelectedItem(item);
                rootNavigation?.navigate('EditItem');
              }}
              onAddItem={() => rootNavigation?.navigate('AddItem')}
              onOpenItem={(item) => {
                setSelectedItem(item);
                rootNavigation?.navigate('ItemDetails');
              }}
            />
          );
        }}
      </Tab.Screen>

      <Tab.Screen name="Образы">
        {({ navigation }) => (
          <CreateScreen
            items={items}
            outfits={outfits}
            onSaveOutfit={onSaveOutfit}
            onEditOutfit={(outfit) => {
              setSelectedOutfit(outfit);
              navigation.getParent()?.navigate('EditOutfit');
            }}
            onDeleteOutfit={onDeleteOutfit}
            onBack={() => navigation.navigate('Главная')}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Каталог">
        {({ navigation }) => (
          <CatalogScreen
            onOpenProduct={(product) => {
              navigation.getParent()?.navigate('ProductDetails', {
                product,
              });
            }}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Профиль">
        {({ navigation }) => {
          const rootNavigation = navigation.getParent();

          return (
            <ProfileScreen
              items={items}
              favorites={favorites}
              userName={userProfile.name}
              userEmail={userProfile.email}
              onSaveProfile={onSaveProfile}
              onOpenItem={(item) => {
                setSelectedItem(item);
                rootNavigation?.navigate('ItemDetails');
              }}
              onOpenWardrobe={() => navigation.navigate('Гардероб')}
              onLogout={onLogout}
              isDark={isDark}
              onToggleTheme={onToggleTheme}
              colors={colors}
            />
          );
        }}
      </Tab.Screen>

      <Tab.Screen
        name="UI-Kit"
        component={UIKitScreen}
      />
    </Tab.Navigator>
  );
}
