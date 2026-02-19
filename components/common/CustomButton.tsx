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
        "w-full shadow-lg shadow-[#0500A0]/40 rounded-2xl",
        className
      )}
    >
      <LinearGradient
  colors={["#0500A0", "#7D6096"]}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 0 }}
  className="py-4 rounded-2xl items-center"
>
  <Text className="text-white font-bold text-base font-sans">
    Sign In
  </Text>
</LinearGradient>

    </TouchableOpacity>
  );
}
