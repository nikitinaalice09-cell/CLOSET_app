
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useThemeColors } from '../../constants/ThemeContext';

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  icon,
  isPassword = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  ...restProps
}) {
  const { colors } = useThemeColors();

  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const borderColor = error
    ? colors.error
    : isFocused
      ? colors.primary
      : colors.border;

  return (
    <View style={styles.container}>

      {label && (
        <Text style={[styles.label, { color: colors.text }]}>
          {label}
        </Text>
      )}

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.white,
            borderColor: borderColor,
          },
          multiline && styles.multilineContainer,
        ]}
      >

        {icon && (
          <View style={styles.icon}>
            {icon}
          </View>
        )}

        <TextInput
          style={[
            styles.input,
            { color: colors.text },
            multiline && styles.multilineInput,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          secureTextEntry={isPassword && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...restProps}
        />

        {isPassword && (
          <TouchableOpacity
            style={styles.passwordButton}
            onPress={() => {
              setShowPassword(previous => !previous);
            }}
            activeOpacity={0.6}
            hitSlop={{
              top: 10,
              bottom: 10,
              left: 10,
              right: 10,
            }}
          >
            <Text
              style={[
                styles.passwordText,
                { color: colors.primary },
              ]}
            >
              {showPassword ? 'Скрыть' : 'Показать'}
            </Text>
          </TouchableOpacity>
        )}

      </View>

      {error ? (
        <Text style={[styles.error, { color: colors.error }]}>
          {error}
        </Text>
      ) : null}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },

  inputContainer: {
    width: '100%',
    minHeight: 52,
    borderWidth: 1.5,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    overflow: 'visible',
  },

  input: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    fontSize: 15,
    paddingVertical: 12,
  },

  icon: {
    marginRight: 10,
  },

  passwordButton: {
    width: 75,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    elevation: 3,
  },

  passwordText: {
    fontSize: 13,
    fontWeight: '600',
  },

  multilineContainer: {
    alignItems: 'flex-start',
    minHeight: 100,
  },

  multilineInput: {
    minHeight: 90,
    textAlignVertical: 'top',
  },

  error: {
    fontSize: 12,
    marginTop: 6,
  },
});
