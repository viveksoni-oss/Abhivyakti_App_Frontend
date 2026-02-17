import React from "react";
import { View, Platform, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";

export default function BackgroundDecoration() {
  return (
    <View className="absolute inset-0 bg-white">
      {/* Decorative Orbs */}
      <View
        className="absolute top-0 right-0 w-72 h-72 bg-primary-light/40 rounded-full"
        style={{ transform: [{ translateX: 50 }, { translateY: -50 }] }}
      />
      <View
        className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-light/30 rounded-full"
        style={{ transform: [{ translateX: -50 }, { translateY: 50 }] }}
      />
      <View className="absolute top-1/3 left-1/4 w-40 h-40 bg-highlight/30 rounded-full" />

      {/* Glassmorphism Blur Layer */}
      {Platform.OS === "android" ? (
        // Android fallback: Semi-transparent white overlay
        <View className="absolute inset-0 bg-white/50 " />
      ) : (
        // iOS/Web: Real Blur
        <BlurView
          intensity={50}
          tint="light"
          style={StyleSheet.absoluteFill}
          // experimentalBlurMethod="dimezisBlurView"
        />
      )}
    </View>
  );
}
