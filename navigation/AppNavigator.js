
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainTabs from './MainTabs';

import LoginScreen from '../screens/login';
import DetailScreen from '../screens/opisanie';
import AddScreen from '../screens/add';
import StateScreen from '../screens/state';
import CreateScreen from '../screens/create';
import UIKitScreen from '../screens/UIKitScreen';
import ProductDetailsScreen from '../screens/productDetails';

const Stack = createNativeStackNavigator();

export default function AppNavigator({
  onLogin,
  items = [],
  outfits = [],
  favorites = [],
  userProfile,
  isDark,
  colors,
  onToggleTheme,
  onSaveProfile,
  onSaveItem,
  onUpdateItem,
  onDeleteItem,
  onToggleFavorite,
  onSaveOutfit,
  onDeleteOutfit,
  selectedItem,
  setSelectedItem,
  selectedOutfit,
  setSelectedOutfit,
  onLogout,
}) {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}
    >

      {/* ВХОД */}
      <Stack.Screen name="Login">
        {(props) => (
          <LoginScreen
            {...props}
            onLogin={(account) => {
              onLogin(account);
              props.navigation.replace('MainTabs');
            }}
          />
        )}
      </Stack.Screen>

      {/* ГЛАВНЫЕ ВКЛАДКИ */}
      <Stack.Screen name="MainTabs">
        {(props) => (
          <MainTabs
            {...props}
            items={items}
            outfits={outfits}
            favorites={favorites}
            userProfile={userProfile}
            isDark={isDark}
            colors={colors}
            onToggleTheme={onToggleTheme}
            onSaveProfile={onSaveProfile}
            onSaveItem={onSaveItem}
            onUpdateItem={onUpdateItem}
            onDeleteItem={onDeleteItem}
            onToggleFavorite={onToggleFavorite}
            onSaveOutfit={onSaveOutfit}
            onDeleteOutfit={onDeleteOutfit}
            onLogout={() => {
              onLogout();
              props.navigation.replace('Login');
            }}
            setSelectedItem={setSelectedItem}
            setSelectedOutfit={setSelectedOutfit}
          />
        )}
      </Stack.Screen>

      {/* ПОДРОБНОСТИ ВЕЩИ */}
      <Stack.Screen name="ItemDetails">
        {(props) => (
          <DetailScreen
            {...props}
            item={selectedItem}
            items={items}
            favorites={favorites}

            onToggleFavorite={(itemId) => {
              onToggleFavorite?.(itemId);
            }}

            onBack={() => {
              setSelectedItem(null);
              props.navigation.goBack();
            }}

            onEdit={() => {
              if (selectedItem) {
                props.navigation.navigate('EditItem');
              }
            }}

            onDelete={async (itemId) => {
              await onDeleteItem?.(itemId);
              setSelectedItem(null);
              props.navigation.goBack();
            }}

            setSelectedItem={setSelectedItem}
          />
        )}
      </Stack.Screen>

      {/* ТОВАР ИЗ API */}
      <Stack.Screen name="ProductDetails">
        {(props) => (
          <ProductDetailsScreen {...props} />
        )}
      </Stack.Screen>

      {/* ДОБАВЛЕНИЕ ВЕЩИ */}
      <Stack.Screen name="AddItem">
        {(props) => (
          <AddScreen
            {...props}
            onSave={onSaveItem}
            initialItem={null}
          />
        )}
      </Stack.Screen>

      {/* РЕДАКТИРОВАНИЕ ВЕЩИ */}
      <Stack.Screen name="EditItem">
        {(props) => (
          <AddScreen
            {...props}
            onSave={onUpdateItem}
            initialItem={selectedItem}
          />
        )}
      </Stack.Screen>

      {/* СОЗДАНИЕ ОБРАЗА */}
      <Stack.Screen name="AddOutfit">
        {(props) => (
          <CreateScreen
            {...props}
            items={items}
            outfits={outfits}
            initialOutfit={null}
            onSaveOutfit={async (outfit) => {
              const result = await onSaveOutfit(outfit);

              if (result) {
                props.navigation.goBack();
              }
            }}
            onEditOutfit={(outfit) => {
              setSelectedOutfit(outfit);
              props.navigation.navigate('EditOutfit');
            }}
            onDeleteOutfit={onDeleteOutfit}
            onBack={() => props.navigation.goBack()}
          />
        )}
      </Stack.Screen>

      {/* РЕДАКТИРОВАНИЕ ОБРАЗА */}
      <Stack.Screen name="EditOutfit">
        {(props) => (
          <CreateScreen
            {...props}
            items={items}
            outfits={outfits}
            initialOutfit={selectedOutfit}
            onSaveOutfit={async (outfit) => {
              const result = await onSaveOutfit(outfit);

              if (result) {
                setSelectedOutfit(null);
                props.navigation.goBack();
              }
            }}
            onDeleteOutfit={async (outfitId) => {
              const result = await onDeleteOutfit(outfitId);

              if (result) {
                setSelectedOutfit(null);
                props.navigation.goBack();
              }
            }}
            onBack={() => {
              setSelectedOutfit(null);
              props.navigation.goBack();
            }}
          />
        )}
      </Stack.Screen>

      {/* СОСТОЯНИЕ ПРИЛОЖЕНИЯ */}
      <Stack.Screen name="AppStates">
        {(props) => (
          <StateScreen
            {...props}
            items={items}
            outfits={outfits}
          />
        )}
      </Stack.Screen>

      {/* UI KIT */}
      <Stack.Screen
        name="UIKit"
        component={UIKitScreen}
        options={{
          headerShown: true,
          title: 'UI-Kit',
        }}
      />

    </Stack.Navigator>
  );
}
