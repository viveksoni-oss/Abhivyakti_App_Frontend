import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { clsx } from "clsx"; // Optional helper for cleaner classes

interface InputFieldProps {
  label: string;
  placeholder: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  showPasswordToggle?: boolean;
  onTogglePassword?: () => void;
  showPassword?: boolean;
  onBlur?: () => void;
}

export default function InputField({
  label,
  placeholder,
  icon,
  value,
  onChangeText,
  error,
  secureTextEntry = false,
  keyboardType = "default",
  autoCapitalize = "none",
  showPasswordToggle = false,
  onTogglePassword,
  showPassword = false,
  onBlur,
}: InputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="mb-4">
      <Text className="text-[#0b077e] mb-2 text-sm font-medium font-sans">
        {label}
      </Text>

      <View
        className={clsx(
          "flex-row items-center rounded-xl px-4 border transition-colors duration-200",
          // Default Border
          "bg-white/10 border-white/10",
          // Focus Border (Changes to Highlight color)
          isFocused ? "border-[#0500A0] bg-white/25": "border-white/90",
          // Error Border (Overrides focus if error exists)
          error ? "border-error" : ""
        )}
      >
        <Ionicons
          name={icon}
          size={20}
          // Icon color changes on focus - using highlight (#ff8a40) and neutral tones
          color={error ? "#ef4444" : isFocused ? "#0500A0" : "#d4d4d8"}
        />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#0b077e"
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          secureTextEntry={secureTextEntry}
          className="flex-1 py-4 px-3 text-[#0b077e] text-base font-sans"
          // Handle Focus State
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            if (onBlur) onBlur();
          }}
        />

        {showPasswordToggle && onTogglePassword && (
          <TouchableOpacity onPress={onTogglePassword}>
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={isFocused ? "#0500A0" : "#d4d4d8"}
            />
          </TouchableOpacity>
        )}
      </View>

      {error ? (
        <Text className="text-error text-xs mt-1 font-medium font-sans">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
