
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainTabs from './MainTabs';

import LoginScreen from '../screens/login';
import DetailScreen from '../screens/opisanie';
import AddScreen from '../screens/add';
import StateScreen from '../screens/state';
import CreateScreen from '../screens/create';
import UIKitScreen from '../screens/UIKitScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator({
  onLogin,
  items,
  outfits,
  favorites,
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
      screenOptions={{
        headerShown: false,
      }}
    >

      <Stack.Screen name="Login">
        {props => (
          <LoginScreen
            {...props}
            onLogin={onLogin}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="MainTabs">
        {props => (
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
            onLogout={onLogout}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="ItemDetails">
        {props => (
          <DetailScreen
            {...props}
            item={selectedItem}
            items={items}
            onUpdateItem={onUpdateItem}
            onDeleteItem={onDeleteItem}
            onToggleFavorite={onToggleFavorite}
            setSelectedItem={setSelectedItem}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="AddItem">
        {props => (
          <AddScreen
            {...props}
            onSaveItem={onSaveItem}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="EditItem">
        {props => (
          <AddScreen
            {...props}
            item={selectedItem}
            onSaveItem={onUpdateItem}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="AddOutfit">
        {props => (
          <CreateScreen
            {...props}
            items={items}
            onSaveOutfit={onSaveOutfit}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="EditOutfit">
        {props => (
          <CreateScreen
            {...props}
            items={items}
            outfit={selectedOutfit}
            onSaveOutfit={onSaveOutfit}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="AppStates">
        {props => (
          <StateScreen
            {...props}
            items={items}
            outfits={outfits}
          />
        )}
      </Stack.Screen>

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
