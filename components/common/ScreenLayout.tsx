import React from "react";
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

type Props = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  gradientColors?: string[];

  // NEW 🔥
  headerCircles?: string[]; // image URLs
};

export default function ScreenLayout({
  title,
  subtitle,
  children,
  gradientColors = ["#0500A0", "#7D6096"],
  headerCircles = [],
}: Props) {
  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" />

      {/* Fixed Header */}
      <LinearGradient
        colors={gradientColors}
        end={{ x: 1, y: 1 }}
        className="px-6 pt-16 pb-20"
      >
        <SafeAreaView>
          {/* Title */}
          <Text className="text-white text-3xl font-bold font-sans">
            {title}
          </Text>

          {subtitle ? (
            <Text className="text-white/90 text-base font-sans mt-2">
              {subtitle}
            </Text>
          ) : null}

          {/* BIG CIRCLE IMAGES IN HEADER */}
          {headerCircles.length > 0 && (
            <View className="flex-row justify-center items-center mt-8">
              {headerCircles.slice(0, 4).map((src, index) => (
                <View
                  key={index}
                  className={`w-28 h-28 rounded-full overflow-hidden border-4 border-white/80 shadow-xl ${
                    index !== 0 ? "-ml-8" : ""
                  }`}
                >
                  <Image source={{ uri: src }} className="w-full h-full" />
                </View>
              ))}
            </View>
          )}
        </SafeAreaView>
      </LinearGradient>

      {/* Scroll Content */}
      <View className="flex-1 -mt-10">
        <ScrollView
          style={{ backgroundColor: "#fff" }}
          className="flex-1 rounded-t-[30px]"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 24, paddingBottom: 120 }}
        >
          <View className="px-6">{children}</View>
        </ScrollView>
      </View>
    </View>
  );
}
