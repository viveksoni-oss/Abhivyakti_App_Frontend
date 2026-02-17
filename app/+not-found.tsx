// app/+not-found.tsx
import { Link, useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function NotFound() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white items-center justify-center px-6">
      {/* 404 Illustration */}
      <View className="items-center mb-8">
        <Text className="text-9xl font-bold text-purple-900 mb-2">404</Text>
        <View className="w-64 h-64 bg-purple-100 rounded-full items-center justify-center mb-4">
          <Text className="text-8xl">🎭</Text>
        </View>
      </View>

      {/* Error Message */}
      <Text className="text-3xl font-bold text-purple-900 text-center mb-3">
        Page Not Found
      </Text>
      <Text className="text-lg text-gray-600 text-center mb-8 px-4">
        Oops! The page you're looking for doesn't exist. It might have been
        moved or deleted.
      </Text>

      {/* Action Buttons */}
      <View className="w-full px-4">
        <TouchableOpacity
          onPress={() => router.push("/")}
          className="bg-purple-900 py-4 rounded-full mb-4"
        >
          <Text className="text-white font-bold text-lg text-center">
            Go to Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/(tabs)/home")}
          className="bg-purple-100 py-4 rounded-full mb-4"
        >
          <Text className="text-purple-900 font-bold text-lg text-center">
            Browse Events
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.back()}
          className="border-2 border-purple-900 py-4 rounded-full"
        >
          <Text className="text-purple-900 font-bold text-lg text-center">
            Go Back
          </Text>
        </TouchableOpacity>
      </View>

      {/* Additional Help */}
      <View className="mt-8">
        <Text className="text-gray-500 text-center mb-2">Need help?</Text>
        <Link href="/faq" asChild>
          <TouchableOpacity>
            <Text className="text-purple-900 font-semibold text-center underline">
              Visit our FAQ
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}
