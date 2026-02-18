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
      Alert.alert(
        "Abhivyakti'26 🎉",
        "Welcome to IIT Kanpur's Annual Startup & Innovation Festival!\n\n(Push notifications only work on iOS/Android apps)",
        [{ text: "OK" }]
      );
      setNotificationCount(notificationCount + 1);
      return;
    }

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
    <SafeAreaView className="flex-1 bg-white">
      {/* ✅ Perfect for iPhone + Android */}
<StatusBar barStyle="light-content" backgroundColor="#0500A0" />

      {/* Header Section with Gradient */}
      <LinearGradient
        colors={["#0500A0", "#7D6096"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
className="px-6 pt-20 pb-10"
      >
        {/* Top Bar */}
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-white text-sm font-sans">Welcome to</Text>
            <Text className="text-white text-3xl font-bold font-sans mt-1">
              Abhivyakti'26
            </Text>
          </View>

          {/* Notification Bell */}
          <TouchableOpacity
            activeOpacity={0.9}
            className="relative bg-white/20 p-3 rounded-full"
          >
            <Ionicons name="notifications-outline" size={24} color="white" />
            {notificationCount > 0 && (
              <View className="absolute -top-1 -right-1 bg-[#AC5698] rounded-full w-6 h-6 items-center justify-center border-2 border-white">
                <Text className="text-white text-xs font-bold">
                  {notificationCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Event Info Card */}
        <View className="bg-white/15 rounded-2xl p-4 border border-white/30">
          <View className="flex-row items-center">
            <View className="bg-white/25 p-2 rounded-lg">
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
      </LinearGradient>

      {/* Scrollable Content */}
      <View className="flex-1 bg-white">
        <ScrollView
          showsVerticalScrollIndicator={false}
          className="flex-1 bg-white rounded-t-[30px]"
          contentContainerStyle={{
            paddingTop: 24,
            paddingBottom: 160,
          }}
        >
          <View className="px-6">
            {/* Quick Actions */}
            <View className="flex-row justify-between mb-6">
              <TouchableOpacity activeOpacity={0.9} className="flex-1 mr-2">
                <View className="rounded-2xl p-5 bg-white border border-[#E0E0E0] shadow-sm">
                  <View className="bg-[#0500A0]/10 w-12 h-12 rounded-xl items-center justify-center mb-3">
                    <Ionicons
                      name="calendar-outline"
                      size={24}
                      color="#0500A0"
                    />
                  </View>
                  <Text className="text-[#212121] font-bold font-sans text-base">
                    Events
                  </Text>
                  <Text className="text-[#616161] text-xs font-sans mt-1">
                    Browse all
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity activeOpacity={0.9} className="flex-1 ml-2">
                <View className="rounded-2xl p-5 bg-white border border-[#E0E0E0] shadow-sm">
                  <View className="bg-[#0500A0]/10 w-12 h-12 rounded-xl items-center justify-center mb-3">
                    <Ionicons name="ticket-outline" size={24} color="#0500A0" />
                  </View>
                  <Text className="text-[#212121] font-bold font-sans text-base">
                    Tickets
                  </Text>
                  <Text className="text-[#616161] text-xs font-sans mt-1">
                    My passes
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Upcoming Events Section */}
            <View className="mb-6">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-[#212121] text-xl font-bold font-sans">
                  Upcoming Events
                </Text>
                <TouchableOpacity activeOpacity={0.9}>
                  <Text className="text-[#0500A0] font-sans font-bold">
                    View All →
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Event Card 1 */}
              <TouchableOpacity
                activeOpacity={0.9}
                className="bg-white rounded-2xl mb-4 border border-[#E0E0E0] overflow-hidden shadow-sm"
              >
                <View className="p-5">
                  <View className="flex-row items-start">
                    <LinearGradient
                      colors={["#AC5698", "#7D6096"]}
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
                          color="#7D6096"
                        />
                        <Text className="text-[#616161] text-sm ml-1 font-sans">
                          10:00 AM - 5:00 PM
                        </Text>
                      </View>
                      <View className="flex-row items-center">
                        <Ionicons
                          name="location-outline"
                          size={14}
                          color="#7D6096"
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

              {/* Event Card 2 */}
              <TouchableOpacity
                activeOpacity={0.9}
                className="bg-white rounded-2xl mb-4 border border-[#E0E0E0] overflow-hidden shadow-sm"
              >
                <View className="p-5">
                  <View className="flex-row items-start">
                    <LinearGradient
                      colors={["#AC5698", "#7D6096"]}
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
                          color="#7D6096"
                        />
                        <Text className="text-[#616161] text-sm ml-1 font-sans">
                          2:00 PM - 4:00 PM
                        </Text>
                      </View>
                      <View className="flex-row items-center">
                        <Ionicons
                          name="location-outline"
                          size={14}
                          color="#7D6096"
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

            {/* Feedback Section */}
            <View className="mb-6">
              <Text className="text-[#212121] text-xl font-bold font-sans mb-4">
                Share Your Feedback
              </Text>

              <TouchableOpacity
                activeOpacity={0.9}
                className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center flex-1">
                    <LinearGradient
                      colors={["#AC5698", "#7D6096"]}
                      className="w-12 h-12 rounded-xl items-center justify-center mr-4"
                    >
                      <Ionicons
                        name="chatbubble-outline"
                        size={24}
                        color="white"
                      />
                    </LinearGradient>

                    <View className="flex-1">
                      <Text className="text-[#212121] font-bold font-sans">
                        Rate Your Experience
                      </Text>
                      <Text className="text-[#616161] text-sm font-sans mt-1">
                        Help us improve Abhivyakti
                      </Text>
                    </View>
                  </View>

                  <Ionicons name="chevron-forward" size={20} color="#0500A0" />
                </View>
              </TouchableOpacity>
            </View>

            {/* Announcements */}
            <View className="mb-6">
              <Text className="text-[#212121] text-xl font-bold font-sans mb-4">
                Latest Announcements
              </Text>

              <View className="bg-white rounded-2xl p-5 border border-[#E0E0E0] mb-3 shadow-sm">
                <View className="flex-row items-start">
                  <View className="bg-[#0500A0]/10 p-2 rounded-lg">
                    <Ionicons name="megaphone" size={20} color="#0500A0" />
                  </View>
                  <View className="flex-1 ml-3">
                    <Text className="text-[#212121] font-bold font-sans mb-1">
                      Registration Deadline Extended
                    </Text>
                    <Text className="text-[#616161] text-sm font-sans">
                      Last date to register is now January 15, 2026
                    </Text>
                    <Text className="text-[#9E9E9E] text-xs font-sans mt-2">
                      2 hours ago
                    </Text>
                  </View>
                </View>
              </View>

              <View className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm">
                <View className="flex-row items-start">
                  <View className="bg-[#0500A0]/10 p-2 rounded-lg">
                    <Ionicons
                      name="information-circle"
                      size={20}
                      color="#0500A0"
                    />
                  </View>
                  <View className="flex-1 ml-3">
                    <Text className="text-[#212121] font-bold font-sans mb-1">
                      Venue Map Available
                    </Text>
                    <Text className="text-[#616161] text-sm font-sans">
                      Download the campus map from the Gallery section
                    </Text>
                    <Text className="text-[#9E9E9E] text-xs font-sans mt-2">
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
      <View className="absolute bottom-6 left-6 right-6">
        <TouchableOpacity onPress={sendTestNotification} activeOpacity={0.9}>
          <LinearGradient
            colors={["#0500A0", "#7D6096"]}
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
    </SafeAreaView>
  );
};

export default Home;
