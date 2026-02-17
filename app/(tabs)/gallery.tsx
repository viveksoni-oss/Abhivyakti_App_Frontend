// app/(tabs)/gallery.tsx
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  Dimensions,
  TextInput,
  TouchableOpacity,
  ScrollViewBase,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

const { width } = Dimensions.get("window");
const imageWidth = (width - 48) / 2;

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Dance", "Music", "Drama", "Art", "Sports"];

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

  const filteredImages =
    activeCategory === "All"
      ? images
      : images.filter((img) => img.category === activeCategory);

  const leftColumn = filteredImages.filter((_, index) => index % 2 === 0);
  const rightColumn = filteredImages.filter((_, index) => index % 2 !== 0);

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="px-6 pt-16 pb-4 bg-purple-900">
        <Text className="text-3xl font-bold text-white mb-1">Gallery</Text>
        <Text className="text-purple-200 mb-4">Abhivyakti Memories</Text>

        {/* Search Bar */}
        <View className="bg-white/20 flex-row items-center px-4 py-3 rounded-full">
          <Ionicons name="search" size={20} color="#fff" />
          <TextInput
            placeholder="Search photos..."
            placeholderTextColor="#c4b5fd"
            className="flex-1 ml-2 text-white"
          />
        </View>
      </View>

      {/* Category Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="max-h-20 px-4 pt-4 pb-2"
        contentContainerStyle={{ gap: 10, alignItems: "center" }}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            onPress={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full ${
              activeCategory === category ? "bg-purple-900" : "bg-purple-100"
            }`}
          >
            <Text
              className={`font-semibold ${
                activeCategory === category ? "text-white" : "text-purple-900"
              }`}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Masonry Grid */}
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row px-4 pt-2">
          {/* Left Column */}
          <View className="flex-1 pr-2">
            {leftColumn.map((image) => (
              <Pressable
                key={image.id}
                className="mb-4 rounded-2xl overflow-hidden bg-gray-200 shadow-sm"
                onPress={() => console.log(`Pressed image ${image.id}`)}
              >
                <Image
                  source={{ uri: image.uri }}
                  style={{ width: imageWidth, height: image.height }}
                  resizeMode="cover"
                />
                <View className="absolute top-2 right-2 bg-purple-900/80 px-3 py-1 rounded-full">
                  <Text className="text-white text-xs font-semibold">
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
                className="mb-4 rounded-2xl overflow-hidden bg-gray-200 shadow-sm"
                onPress={() => console.log(`Pressed image ${image.id}`)}
              >
                <Image
                  source={{ uri: image.uri }}
                  style={{ width: imageWidth, height: image.height }}
                  resizeMode="cover"
                />
                <View className="absolute top-2 right-2 bg-purple-900/80 px-3 py-1 rounded-full">
                  <Text className="text-white text-xs font-semibold">
                    {image.category}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
