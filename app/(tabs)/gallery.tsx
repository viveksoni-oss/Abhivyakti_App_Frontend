import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  Dimensions,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");
const imageWidth = (width - 48) / 2;

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = ["All", "Dance", "Music", "Drama", "Art", "Sports"];

  // Header Circle Images (online)
  const headerImages = [
    "https://picsum.photos/500/500?random=21",
    "https://picsum.photos/500/500?random=22",
    "https://picsum.photos/500/500?random=23",
    "https://picsum.photos/500/500?random=24",
  ];

  const images = [
    {
      id: 1,
      height: 200,
      uri: "https://picsum.photos/400/600?random=1",
      category: "Dance",
    },
    {
      id: 2,
      height: 280,
      uri: "https://picsum.photos/400/800?random=2",
      category: "Music",
    },
    {
      id: 3,
      height: 240,
      uri: "https://picsum.photos/400/700?random=3",
      category: "Drama",
    },
    {
      id: 4,
      height: 180,
      uri: "https://picsum.photos/400/500?random=4",
      category: "Art",
    },
    {
      id: 5,
      height: 260,
      uri: "https://picsum.photos/400/750?random=5",
      category: "Dance",
    },
    {
      id: 6,
      height: 220,
      uri: "https://picsum.photos/400/650?random=6",
      category: "Music",
    },
    {
      id: 7,
      height: 200,
      uri: "https://picsum.photos/400/600?random=7",
      category: "Sports",
    },
    {
      id: 8,
      height: 300,
      uri: "https://picsum.photos/400/900?random=8",
      category: "Dance",
    },
    {
      id: 9,
      height: 180,
      uri: "https://picsum.photos/400/500?random=9",
      category: "Drama",
    },
    {
      id: 10,
      height: 250,
      uri: "https://picsum.photos/400/700?random=10",
      category: "Art",
    },
    {
      id: 11,
      height: 220,
      uri: "https://picsum.photos/400/650?random=11",
      category: "Music",
    },
    {
      id: 12,
      height: 280,
      uri: "https://picsum.photos/400/800?random=12",
      category: "Dance",
    },
    {
      id: 13,
      height: 190,
      uri: "https://picsum.photos/400/550?random=13",
      category: "Sports",
    },
    {
      id: 14,
      height: 240,
      uri: "https://picsum.photos/400/700?random=14",
      category: "Drama",
    },
    {
      id: 15,
      height: 260,
      uri: "https://picsum.photos/400/750?random=15",
      category: "Art",
    },
    {
      id: 16,
      height: 200,
      uri: "https://picsum.photos/400/600?random=16",
      category: "Music",
    },
  ];

  const filteredImages = useMemo(() => {
    let data =
      activeCategory === "All"
        ? images
        : images.filter((img) => img.category === activeCategory);

    if (search.trim().length > 0) {
      const q = search.toLowerCase();
      data = data.filter((img) => img.category.toLowerCase().includes(q));
    }

    return data;
  }, [activeCategory, search]);

  const leftColumn = filteredImages.filter((_, index) => index % 2 === 0);
  const rightColumn = filteredImages.filter((_, index) => index % 2 !== 0);

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <LinearGradient
        colors={["#0500A0", "#7D6096"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="px-6 pt-16 pb-16"
      >
        <SafeAreaView>
          {/* BIG CENTER CIRCLES */}
          <View className="flex-row justify-center items-center mb-6">
            {headerImages.map((src, index) => (
              <View
                key={index}
                className={`w-32 h-32 rounded-full overflow-hidden border-2 border-white shadow-lg ${
                  index !== 0 ? "-ml-7" : ""
                }`}
              >
                <Image source={{ uri: src }} className="w-full h-full" />
              </View>
            ))}
          </View>

          {/* Title */}
          <Text className="text-white text-3xl font-bold font-sans text-center">
            Gallery
          </Text>

          {/* Subtitle */}
          <Text className="text-white/90 text-base font-sans mt-2 text-center">
            Abhivyakti Memories
          </Text>
        </SafeAreaView>
      </LinearGradient>

      {/* Scrollable Content */}
      <View className="flex-1 -mt-10">
        <ScrollView
          className="flex-1 bg-white rounded-t-[30px]"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 24, paddingBottom: 120 }}
        >
          <View className="px-6">
            {/* Search Bar */}
            <View className="bg-[#0500A0]/10 flex-row items-center px-4 py-3 rounded-full border border-[#E0E0E0] mb-5">
              <Ionicons name="search" size={20} color="#0500A0" />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search photos..."
                placeholderTextColor="#7D6096"
                className="flex-1 ml-2 text-[#212121] font-sans"
              />
            </View>

            {/* Category Filters */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="mb-5"
              contentContainerStyle={{ gap: 10, alignItems: "center" }}
            >
              {categories.map((category) => {
                const active = activeCategory === category;

                return (
                  <TouchableOpacity
                    key={category}
                    onPress={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full border ${
                      active
                        ? "bg-[#0500A0] border-[#0500A0]"
                        : "bg-white border-[#E0E0E0]"
                    }`}
                  >
                    <Text
                      className={`font-semibold font-sans ${
                        active ? "text-white" : "text-[#212121]"
                      }`}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Masonry Grid */}
            <View className="flex-row">
              {/* Left Column */}
              <View className="flex-1 pr-2">
                {leftColumn.map((image) => (
                  <Pressable
                    key={image.id}
                    className="mb-4 rounded-2xl overflow-hidden bg-[#F5F5F5] border border-[#E0E0E0] shadow-sm"
                    onPress={() => console.log(`Pressed image ${image.id}`)}
                  >
                    <Image
                      source={{ uri: image.uri }}
                      style={{ width: imageWidth, height: image.height }}
                      resizeMode="cover"
                    />

                    <View className="absolute top-2 right-2 bg-[#AC5698]/90 px-3 py-1 rounded-full">
                      <Text className="text-white text-xs font-semibold font-sans">
                        {image.category}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>

              {/* Right Column */}
              <View className="flex-1 pl-2">
                {rightColumn.map((image) => (
                  <Pressable
                    key={image.id}
                    className="mb-4 rounded-2xl overflow-hidden bg-[#F5F5F5] border border-[#E0E0E0] shadow-sm"
                    onPress={() => console.log(`Pressed image ${image.id}`)}
                  >
                    <Image
                      source={{ uri: image.uri }}
                      style={{ width: imageWidth, height: image.height }}
                      resizeMode="cover"
                    />

                    <View className="absolute top-2 right-2 bg-[#AC5698]/90 px-3 py-1 rounded-full">
                      <Text className="text-white text-xs font-semibold font-sans">
                        {image.category}
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
