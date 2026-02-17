import React from "react";
import { View, Text, ScrollView, SafeAreaView, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function ScrollableLayoutOverlap() {
  return (
    <View className="flex-1 bg-neutral-900">
      <StatusBar barStyle="light-content" />

      {/* Fixed Primary Color Header Section - Taller */}
      <LinearGradient
        colors={["#6c3231", "#8a4544"]}
        className="px-6 pt-16 pb-20"
      >
        <SafeAreaView>
          <Text className="text-white text-3xl font-bold font-sans">
            Page Title
          </Text>
          <Text className="text-neutral-200 text-base font-sans mt-2">
            Subtitle or description
          </Text>
        </SafeAreaView>
      </LinearGradient>

      {/* Scrollable Content with Overlap */}
      <View className="flex-1 -mt-12">
        <ScrollView
          className="flex-1 bg-neutral-900 rounded-t-[40px]"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 24, paddingBottom: 40 }}
        >
          <View className="px-6">
            {/* Content Cards */}
            <View className="bg-white/5 rounded-2xl p-6 mb-4 border border-white/10">
              <Text className="text-white text-xl font-bold font-sans mb-3">
                Section 1
              </Text>
              <Text className="text-neutral-300 text-base font-sans leading-6">
                This version has more overlap creating a card-floating effect.
              </Text>
            </View>

            <View className="bg-white/5 rounded-2xl p-6 mb-4 border border-white/10">
              <Text className="text-white text-xl font-bold font-sans mb-3">
                Section 2
              </Text>
              <Text className="text-neutral-300 text-base font-sans leading-6">
                The content appears to float over the gradient header.
              </Text>
            </View>

            <View className="bg-white/5 rounded-2xl p-6 mb-4 border border-white/10">
              <Text className="text-white text-xl font-bold font-sans mb-3">
                Section 3
              </Text>
              <Text className="text-neutral-300 text-base font-sans leading-6">
                Scroll down to see more sections and content areas.
              </Text>
            </View>

            <View className="bg-white/5 rounded-2xl p-6 mb-4 border border-white/10">
              <Text className="text-white text-xl font-bold font-sans mb-3">
                Section 4
              </Text>
              <Text className="text-neutral-300 text-base font-sans leading-6">
                Perfect for modern mobile app designs with depth and hierarchy.
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
