import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";
import BackgroundDecoration from "../components/common/BackgroundDecoration"; // Assuming path

// Updated Data with Theme Colors
const onboardingData = [
  {
    id: 1,
    title: "Welcome to Abhivyakti",
    description:
      "Experience the biggest cultural fest of IIT Kanpur with amazing events, performances, and competitions",
    icon: "musical-notes",
    // Primary Gradient (Reddish Brown)
    color: ["#6c3231", "#8a4544"],
  },
  {
    id: 2,
    title: "Stay Updated",
    description:
      "Get real-time notifications about schedule changes, event reminders, and important announcements",
    icon: "notifications",
    // Secondary Gradient (Dark Blue)
    color: ["#2d415c", "#3e5675"],
  },
  {
    id: 3,
    title: "Explore Events",
    description:
      "Browse through schedules, book tickets, and create your personalized event calendar",
    icon: "calendar",
    // Highlight Gradient (Orange)
    color: ["#cc6e33", "#ff8a40"],
  },
];

export default function OnboardingScreen() {
  const swiperRef = useRef<Swiper>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  const isLastSlide = activeIndex === onboardingData.length - 1;

  const handleSkip = () => {
    router.replace("/(auth)/signin");
  };

  const handleNext = () => {
    if (isLastSlide) {
      router.replace("/(auth)/signin");
    } else {
      swiperRef.current?.scrollBy(1);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-neutral-900">
      {/* Background Component */}
      <BackgroundDecoration />

      {/* Skip Button */}
      <View className="w-full flex justify-end items-end p-5 z-10">
        <TouchableOpacity onPress={handleSkip} className="px-4  py-2">
          <Text className="text-neutral-900 text-base font-medium font-sans">
            Skip
          </Text>
        </TouchableOpacity>
      </View>

      {/* Swiper Content */}
      <Swiper
        ref={swiperRef}
        loop={false}
        // Pagination Dots
        dot={<View className="w-8 h-2 mx-1 bg-neutral-100/20 rounded-full" />}
        activeDot={<View className="w-8 h-2 mx-1 bg-highlight rounded-full" />}
        onIndexChanged={(index) => setActiveIndex(index)}
        containerStyle={{ flex: 1 }}
      >
        {onboardingData.map((item) => (
          <View
            key={item.id}
            className="flex-1 items-center justify-center px-8"
          >
            <LinearGradient
              //@ts-ignore
              colors={item.color}
              className="w-40 h-40 rounded-full  overflow-hidden items-center justify-center mb-12 shadow-2xl shadow-black/50"
            >
              <Ionicons name={item.icon as any} size={72} color="#fff" />
            </LinearGradient>

            <Text className="text-4xl font-bold text-white text-center mb-6 font-sans">
              {item.title}
            </Text>
            <Text className="text-lg text-neutral-200 text-center leading-7 font-sans">
              {item.description}
            </Text>
          </View>
        ))}
      </Swiper>

      {/* Next/Get Started Button */}
      <View className="w-full px-8 pb-8">
        <TouchableOpacity
          // style={{ borderRadius: "50%" }}
          onPress={handleNext}
          className=""
          activeOpacity={0.8}
        >
          <LinearGradient
            // Highlight Gradient for Main Button
            colors={["#ff8a40", "#ffad75"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="py-4 rounded-xl items-center shadow-lg shadow-highlight/20 overflow-hidden"
          >
            <Text className="text-white text-lg font-bold font-sans">
              {isLastSlide ? "Get Started" : "Next"}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
