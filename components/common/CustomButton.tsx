import { clsx } from "clsx";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, TouchableOpacity } from "react-native";

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  className?: string;
}

export default function CustomButton({
  title,
  onPress,
  className = "",
}: CustomButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      // Combine external classes with base structure
      className={clsx(
        "w-full shadow-lg shadow-highlight/40 rounded-xl",
        className
      )}
    >
      <LinearGradient
        colors={["#ff8a40", "#ffad75"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        // Rounded-2xl (20px) applied directly here
        className="py-4 rounded-2xl overflow-hidden items-center justify-center"
      >
        <Text className="text-white text-lg font-bold font-sans tracking-wide">
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}
