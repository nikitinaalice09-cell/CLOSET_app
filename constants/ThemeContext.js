
import React, { createContext, useContext } from 'react';

export const lightColors = {
  background: '#F7F5F0',
  white: '#FFFFFF',
  primary: '#8B735B',
  primaryDark: '#735D49',
  secondary: '#EAE4DA',
  text: '#292722',
  textSecondary: '#858078',
  disabled: '#B8B2A9',
  border: '#E6E0D7',
  success: '#4C956C',
  warning: '#D97706',
  error: '#D45B54',
};

export const darkColors = {
  background: '#1C1B19',
  white: '#292724',
  primary: '#C0A58A',
  primaryDark: '#A88C70',
  secondary: '#38342F',
  text: '#F4F0E9',
  textSecondary: '#B5ADA2',
  disabled: '#77716A',
  border: '#454039',
  success: '#75B88F',
  warning: '#E6A34D',
  error: '#E27C75',
};

export const ThemeContext = createContext({
  isDark: false,
  colors: lightColors,
});

export function useThemeColors() {
  return useContext(ThemeContext);
}
