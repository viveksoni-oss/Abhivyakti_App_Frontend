import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";

// Configure notification handler - Only on native platforms
if (Platform.OS !== "web") {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });
}

const Home = () => {
  const [notificationCount, setNotificationCount] = useState(3);

  // Request permissions and get token - Only on native
  useEffect(() => {
    if (Platform.OS !== "web") {
      registerForPushNotificationsAsync();
    }
  }, []);

  const registerForPushNotificationsAsync = async () => {
    try {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== "granted") {
        Alert.alert("Failed to get push token for push notification!");
        return;
      }

      const token = (await Notifications.getExpoPushTokenAsync()).data;
      console.log("Expo Push Token:", token);
    } catch (error) {
      console.error("Error registering for notifications:", error);
    }
  };

  // Test notification function with platform check
  const sendTestNotification = async () => {
    if (Platform.OS === "web") {
      // For web, show an alert instead
      Alert.alert(
        "Abhivyakti'26 🎉",
        "Welcome to IIT Kanpur's Annual Startup & Innovation Festival!\n\n(Push notifications only work on iOS/Android apps)",
        [{ text: "OK" }]
      );
      setNotificationCount(notificationCount + 1);
      return;
    }

    // For mobile platforms
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Abhivyakti'26 🎉",
          body: "Welcome to IIT Kanpur's Annual Startup & Innovation Festival!",
          data: { screen: "events" },
        },
        trigger: { seconds: 1 },
      });
      setNotificationCount(notificationCount + 1);
    } catch (error) {
      console.error("Error sending notification:", error);
      Alert.alert("Error", "Failed to send notification");
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" />

      {/* Fixed Header Section with Gradient */}
      <LinearGradient
        colors={["#8a4544", "#6c3231", "#5a2928"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="px-6 pt-16 pb-16"
      >
        <SafeAreaView>
          {/* Top Bar */}
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Text className="text-white/80 text-sm font-sans">
                Welcome to
              </Text>
              <Text className="text-white text-3xl font-bold font-sans mt-1">
                Abhivyakti'26
              </Text>
            </View>

            {/* Notification Bell */}
            <TouchableOpacity className="relative bg-white/20 p-3 rounded-full">
              <Ionicons name="notifications-outline" size={24} color="white" />
              {notificationCount > 0 && (
                <View className="absolute -top-1 -right-1 bg-red-500 rounded-full w-6 h-6 items-center justify-center border-2 border-white">
                  <Text className="text-white text-xs font-bold">
                    {notificationCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* Event Info Card */}
          <View className="bg-white/20 rounded-2xl p-4 backdrop-blur-xl border border-white/30">
            <View className="flex-row items-center">
              <View className="bg-white/30 p-2 rounded-lg">
                <Ionicons name="calendar" size={20} color="white" />
              </View>
              <Text className="text-white font-bold ml-3 font-sans text-base">
                January 17-19, 2026
              </Text>
            </View>
            <Text className="text-white/90 text-sm mt-2 font-sans">
              IIT Kanpur's Annual Startup & Innovation Festival
            </Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* Scrollable Content */}
      <View className="flex-1 -mt-8">
        <ScrollView
          className="flex-1 bg-white rounded-t-[30px]"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 24, paddingBottom: 100 }}
        >
          <View className="px-6">
            {/* Quick Actions */}
            <View className="flex-row justify-between mb-6">
              <TouchableOpacity className="flex-1 mr-2">
                <LinearGradient
                  colors={["#8a4544", "#6c3231"]}
                  className="rounded-2xl p-5"
                >
                  <View className="bg-white/20 w-12 h-12 rounded-xl items-center justify-center mb-3">
                    <Ionicons name="calendar-outline" size={24} color="white" />
                  </View>
                  <Text className="text-white font-bold font-sans text-base">
                    Events
                  </Text>
                  <Text className="text-white/80 text-xs font-sans mt-1">
                    Browse all
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity className="flex-1 ml-2">
                <LinearGradient
                  colors={["#8a4544", "#6c3231"]}
                  className="rounded-2xl p-5"
                >
                  <View className="bg-white/20 w-12 h-12 rounded-xl items-center justify-center mb-3">
                    <Ionicons name="ticket-outline" size={24} color="white" />
                  </View>
                  <Text className="text-white font-bold font-sans text-base">
                    Tickets
                  </Text>
                  <Text className="text-white/80 text-xs font-sans mt-1">
                    My passes
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Upcoming Events Section */}
            <View className="mb-6">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-neutral-900 text-xl font-bold font-sans">
                  Upcoming Events
                </Text>
                <TouchableOpacity>
                  <Text className="text-primary font-sans font-bold">
                    View All →
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Event Card 1 */}
              <TouchableOpacity className="bg-neutral-50 rounded-2xl mb-4 border border-neutral-200 overflow-hidden shadow-sm">
                <View className="p-5">
                  <View className="flex-row items-start">
                    <LinearGradient
                      colors={["#8a4544", "#6c3231"]}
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
                      <Text className="text-neutral-900 text-lg font-bold font-sans mb-1">
                        Startup Exhibition
                      </Text>
                      <View className="flex-row items-center mb-2">
                        <Ionicons
                          name="time-outline"
                          size={14}
                          color="#8a4544"
                        />
                        <Text className="text-neutral-600 text-sm ml-1 font-sans">
                          10:00 AM - 5:00 PM
                        </Text>
                      </View>
                      <View className="flex-row items-center">
                        <Ionicons
                          name="location-outline"
                          size={14}
                          color="#8a4544"
                        />
                        <Text className="text-neutral-600 text-sm ml-1 font-sans">
                          Main Auditorium, IIT Kanpur
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View className="h-1 bg-gradient-to-r from-primary to-primary/50" />
              </TouchableOpacity>

              {/* Event Card 2 */}
              <TouchableOpacity className="bg-neutral-50 rounded-2xl mb-4 border border-neutral-200 overflow-hidden shadow-sm">
                <View className="p-5">
                  <View className="flex-row items-start">
                    <LinearGradient
                      colors={["#8a4544", "#6c3231"]}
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
                      <Text className="text-neutral-900 text-lg font-bold font-sans mb-1">
                        Panel Discussion
                      </Text>
                      <View className="flex-row items-center mb-2">
                        <Ionicons
                          name="time-outline"
                          size={14}
                          color="#8a4544"
                        />
                        <Text className="text-neutral-600 text-sm ml-1 font-sans">
                          2:00 PM - 4:00 PM
                        </Text>
                      </View>
                      <View className="flex-row items-center">
                        <Ionicons
                          name="location-outline"
                          size={14}
                          color="#8a4544"
                        />
                        <Text className="text-neutral-600 text-sm ml-1 font-sans">
                          Conference Hall 1
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View className="h-1 bg-gradient-to-r from-primary to-primary/50" />
              </TouchableOpacity>
            </View>

            {/* Feedback Section */}
            <View className="mb-6">
              <Text className="text-neutral-900 text-xl font-bold font-sans mb-4">
                Share Your Feedback
              </Text>
              <TouchableOpacity className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-5 border border-primary/20">
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center flex-1">
                    <LinearGradient
                      colors={["#8a4544", "#6c3231"]}
                      className="w-12 h-12 rounded-xl items-center justify-center mr-4"
                    >
                      <Ionicons
                        name="chatbubble-outline"
                        size={24}
                        color="white"
                      />
                    </LinearGradient>
                    <View className="flex-1">
                      <Text className="text-neutral-900 font-bold font-sans">
                        Rate Your Experience
                      </Text>
                      <Text className="text-neutral-600 text-sm font-sans mt-1">
                        Help us improve Abhivyakti
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#8a4544" />
                </View>
              </TouchableOpacity>
            </View>

            {/* Announcements */}
            <View className="mb-6">
              <Text className="text-neutral-900 text-xl font-bold font-sans mb-4">
                Latest Announcements
              </Text>
              <View className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 mb-3">
                <View className="flex-row items-start">
                  <View className="bg-primary/10 p-2 rounded-lg">
                    <Ionicons name="megaphone" size={20} color="#8a4544" />
                  </View>
                  <View className="flex-1 ml-3">
                    <Text className="text-neutral-900 font-bold font-sans mb-1">
                      Registration Deadline Extended
                    </Text>
                    <Text className="text-neutral-600 text-sm font-sans">
                      Last date to register is now January 15, 2026
                    </Text>
                    <Text className="text-neutral-400 text-xs font-sans mt-2">
                      2 hours ago
                    </Text>
                  </View>
                </View>
              </View>

              <View className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200">
                <View className="flex-row items-start">
                  <View className="bg-primary/10 p-2 rounded-lg">
                    <Ionicons
                      name="information-circle"
                      size={20}
                      color="#8a4544"
                    />
                  </View>
                  <View className="flex-1 ml-3">
                    <Text className="text-neutral-900 font-bold font-sans mb-1">
                      Venue Map Available
                    </Text>
                    <Text className="text-neutral-600 text-sm font-sans">
                      Download the campus map from the Gallery section
                    </Text>
                    <Text className="text-neutral-400 text-xs font-sans mt-2">
                      5 hours ago
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Test Notification Button - Fixed at Bottom */}
      <View className="absolute bottom-24 left-6 right-6">
        <TouchableOpacity onPress={sendTestNotification} activeOpacity={0.8}>
          <LinearGradient
            colors={["#8a4544", "#6c3231"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="py-4 rounded-2xl flex-row items-center justify-center shadow-xl"
          >
            <Ionicons name="notifications" size={20} color="white" />
            <Text className="text-white text-base font-bold ml-2 font-sans">
              Test Push Notification
              {Platform.OS === "web" && " (Alert on Web)"}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Home;
