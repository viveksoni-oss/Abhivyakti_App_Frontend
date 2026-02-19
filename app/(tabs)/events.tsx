import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  blue: "#0500A0",
  purple: "#7D6096",
  pink: "#AC5698",
  text: "#212121",
  subtext: "#616161",
  border: "#E0E0E0",
};

type CategoryKey = "visual" | "music" | "dance" | "theatre";

const Events = () => {
  const [active, setActive] = useState<CategoryKey>("visual");

  const categories = useMemo(
    () => [
      { key: "visual", label: "Visual Arts", icon: "color-palette-outline" },
      { key: "music", label: "Music", icon: "musical-notes-outline" },
      { key: "dance", label: "Dance", icon: "walk-outline" },
      { key: "theatre", label: "Theatre", icon: "film-outline" },
    ],
    []
  );

  const getTitle = () => {
    if (active === "visual") return "Visual Arts";
    if (active === "music") return "Music";
    if (active === "dance") return "Dance";
    return "Theatre";
  };

  const getDescription = () => {
    if (active === "visual")
      return "Meet our Visual Arts mentors — guiding you through creativity, design, sketching, and exhibitions.";
    if (active === "music")
      return "Explore sound, rhythm, and performance with mentors from the music industry.";
    if (active === "dance")
      return "Learn choreography, stage presence, and movement with our dance mentors.";
    return "Stagecraft, acting, storytelling, and performance coaching from theatre mentors.";
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" />

      {/* ✅ FIX 1: SafeArea should wrap header properly */}
      <LinearGradient
        colors={[COLORS.blue, COLORS.purple]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingTop: Platform.OS === "ios" ? 60 : 55,
          paddingBottom: 70,
          paddingHorizontal: 24,
        }}
      >
        <SafeAreaView>
          {/* Top Bar */}
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Text className="text-white text-sm font-sans">Explore all</Text>
              <Text className="text-white text-3xl font-bold font-sans mt-1">
                Events
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              className="bg-white/20 p-3 rounded-full"
            >
              <Ionicons name="calendar-outline" size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* Info Card */}
          <View className="bg-white/15 rounded-2xl p-4 border border-white/30">
            <View className="flex-row items-center">
              <View className="bg-white/25 p-2 rounded-lg">
                <Ionicons name="sparkles" size={20} color="white" />
              </View>

              <Text className="text-white font-bold ml-3 font-sans text-base">
                March 20-21, 2026
              </Text>
            </View>

            <Text className="text-white/90 text-sm mt-2 font-sans">
              Explore all Abhivyakti events.
            </Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* ✅ FIX 2: This wrapper makes iPhone look SAME as Android */}
      <View className="flex-1 bg-white -mt-10 rounded-t-[30px] overflow-hidden">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: 24,
            paddingBottom: 170, // ✅ FIX 3: tab bar safe padding
          }}
        >
          <View className="px-6">
            {/* SECTION 1: Event Info */}
            <View className="mb-6">
              <Text className="text-[#212121] text-xl font-bold font-sans mb-3">
                Event - 2026
              </Text>

              <View className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm">
                <Text className="text-[#616161] font-sans leading-6">
                  Abhivyakti's edition is a celebration of innovation and
                  creativity. Artists, performers, and creators from across
                  India come together to inspire, perform, and build
                  unforgettable memories.
                </Text>
              </View>
            </View>

            {/* SECTION 2: Mentor */}
            <View className="mb-6">
              <Text className="text-[#212121] text-xl font-bold font-sans mb-4">
                Mentor
              </Text>

              {/* ✅ FIX 4: Mentor buttons scroll properly and not cut on iPhone */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  paddingBottom: 10,
                  paddingRight: 30, // 👈 makes last button visible fully
                }}
              >
                {categories.map((item) => {
                  const isActive = active === item.key;

                  return (
                    <TouchableOpacity
                      key={item.key}
                      onPress={() => setActive(item.key)}
                      activeOpacity={0.85}
                      style={{ marginRight: 12 }}
                    >
                      {isActive ? (
                        <LinearGradient
                          colors={[COLORS.blue, COLORS.purple]}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 0 }}
                          style={{
                            paddingHorizontal: 18,
                            paddingVertical: 12,
                            borderRadius: 999,
                            flexDirection: "row",
                            alignItems: "center",

                            // ✅ FIX 5: This stops iPhone rectangle bug
                            overflow: "hidden",
                          }}
                        >
                          <Ionicons
                            name={item.icon as any}
                            size={16}
                            color="white"
                          />
                          <Text className="text-white font-bold ml-2 font-sans">
                            {item.label}
                          </Text>
                        </LinearGradient>
                      ) : (
                        <View
                          style={{
                            paddingHorizontal: 18,
                            paddingVertical: 12,
                            borderRadius: 999,
                            borderWidth: 1,
                            borderColor: COLORS.border,
                            backgroundColor: "white",
                            flexDirection: "row",
                            alignItems: "center",
                          }}
                        >
                          <Ionicons
                            name={item.icon as any}
                            size={16}
                            color={COLORS.blue}
                          />
                          <Text className="text-[#0500A0] font-bold ml-2 font-sans">
                            {item.label}
                          </Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              {/* Mentor Card */}
              <View className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm mt-3">
                <View className="flex-row items-center mb-3">
                  <View className="bg-[#0500A0]/10 p-2 rounded-lg">
                    <Ionicons name="people-outline" size={20} color="#0500A0" />
                  </View>

                  <Text className="text-[#212121] font-bold ml-3 font-sans text-base">
                    {getTitle()} Mentors
                  </Text>
                </View>

                <Text className="text-[#616161] font-sans leading-6">
                  {getDescription()}
                </Text>

                <View className="h-1 bg-[#AC5698] mt-5 rounded-full" />
              </View>
            </View>

            {/* SECTION 3: Upcoming Events */}
            <View className="mb-6">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-[#212121] text-xl font-bold font-sans">
                  Upcoming Events
                </Text>
                <TouchableOpacity activeOpacity={0.7}>
                  <Text className="text-[#0500A0] font-sans font-bold">
                    View All →
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Card 1 */}
              <TouchableOpacity
                activeOpacity={0.85}
                className="bg-white rounded-2xl mb-4 border border-[#E0E0E0] overflow-hidden shadow-sm"
              >
                <View className="p-5">
                  <View className="flex-row items-start">
                    <LinearGradient
                      colors={[COLORS.pink, COLORS.purple]}
                      className="rounded-xl p-3 mr-4"
                    >
                      <Text className="text-white text-lg font-bold font-sans">
                        17
                      </Text>
                      <Text className="text-white/90 text-xs font-sans">
                        JAN
                      </Text>
                    </LinearGradient>

                    <View className="flex-1">
                      <Text className="text-[#212121] text-lg font-bold font-sans mb-1">
                        Startup Exhibition
                      </Text>

                      <View className="flex-row items-center mb-2">
                        <Ionicons
                          name="time-outline"
                          size={14}
                          color={COLORS.purple}
                        />
                        <Text className="text-[#616161] text-sm ml-1 font-sans">
                          10:00 AM - 5:00 PM
                        </Text>
                      </View>

                      <View className="flex-row items-center">
                        <Ionicons
                          name="location-outline"
                          size={14}
                          color={COLORS.purple}
                        />
                        <Text className="text-[#616161] text-sm ml-1 font-sans">
                          Main Auditorium, IIT Kanpur
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View className="h-1 bg-[#AC5698]" />
              </TouchableOpacity>

              {/* Card 2 */}
              <TouchableOpacity
                activeOpacity={0.85}
                className="bg-white rounded-2xl mb-4 border border-[#E0E0E0] overflow-hidden shadow-sm"
              >
                <View className="p-5">
                  <View className="flex-row items-start">
                    <LinearGradient
                      colors={[COLORS.pink, COLORS.purple]}
                      className="rounded-xl p-3 mr-4"
                    >
                      <Text className="text-white text-lg font-bold font-sans">
                        18
                      </Text>
                      <Text className="text-white/90 text-xs font-sans">
                        JAN
                      </Text>
                    </LinearGradient>

                    <View className="flex-1">
                      <Text className="text-[#212121] text-lg font-bold font-sans mb-1">
                        Panel Discussion
                      </Text>

                      <View className="flex-row items-center mb-2">
                        <Ionicons
                          name="time-outline"
                          size={14}
                          color={COLORS.purple}
                        />
                        <Text className="text-[#616161] text-sm ml-1 font-sans">
                          2:00 PM - 4:00 PM
                        </Text>
                      </View>

                      <View className="flex-row items-center">
                        <Ionicons
                          name="location-outline"
                          size={14}
                          color={COLORS.purple}
                        />
                        <Text className="text-[#616161] text-sm ml-1 font-sans">
                          Conference Hall 1
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View className="h-1 bg-[#AC5698]" />
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default Events;
