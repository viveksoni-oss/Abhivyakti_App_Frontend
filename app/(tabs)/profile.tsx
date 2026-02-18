import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function Profile() {
  const [name, setName] = useState("Guest User");
  const [email, setEmail] = useState("guest@abhivyakti.com");
  const [college, setCollege] = useState("IIT Kanpur");
  const [phone, setPhone] = useState("");

  const handleSave = () => {
    Alert.alert("Saved ✅", "Your profile details have been updated!");
  };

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
          {/* Top Row */}
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-white text-sm font-sans">My Account</Text>
              <Text className="text-white text-3xl font-bold font-sans mt-1">
                Profile
              </Text>
            </View>

            <TouchableOpacity className="bg-white/20 p-3 rounded-full">
              <Ionicons name="settings-outline" size={22} color="white" />
            </TouchableOpacity>
          </View>

          {/* Avatar + Name */}
          <View className="items-center mt-8">
            <View className="w-28 h-28 rounded-full overflow-hidden border-2 border-white shadow-lg">
              <Image
                source={{ uri: "https://picsum.photos/300/300?random=99" }}
                className="w-full h-full"
              />
            </View>

            <Text className="text-white text-xl font-bold font-sans mt-4">
              {name}
            </Text>

            <Text className="text-white/90 text-sm font-sans mt-1">
              Abhivyakti'26 Participant
            </Text>
          </View>
        </SafeAreaView>
      </LinearGradient>

      {/* SCROLL CONTENT */}
      <View className="flex-1 -mt-10">
        <ScrollView
          className="flex-1 bg-white rounded-t-[30px]"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 24, paddingBottom: 120 }}
        >
          <View className="px-6">
            {/* Profile Details Card */}
            <View className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm mb-6">
              <Text className="text-[#212121] text-lg font-bold font-sans mb-4">
                Personal Details
              </Text>

              {/* Name */}
              <Text className="text-[#616161] text-sm font-sans mb-2">
                Full Name
              </Text>
              <View className="bg-[#0500A0]/5 border border-[#E0E0E0] rounded-2xl px-4 py-3 mb-4">
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter name"
                  placeholderTextColor="#7D6096"
                  className="text-[#212121] font-sans"
                />
              </View>

              {/* Email */}
              <Text className="text-[#616161] text-sm font-sans mb-2">
                Email
              </Text>
              <View className="bg-[#0500A0]/5 border border-[#E0E0E0] rounded-2xl px-4 py-3 mb-4">
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter email"
                  placeholderTextColor="#7D6096"
                  className="text-[#212121] font-sans"
                  keyboardType="email-address"
                />
              </View>

              {/* Phone */}
              <Text className="text-[#616161] text-sm font-sans mb-2">
                Phone Number
              </Text>
              <View className="bg-[#0500A0]/5 border border-[#E0E0E0] rounded-2xl px-4 py-3 mb-4">
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Enter phone"
                  placeholderTextColor="#7D6096"
                  className="text-[#212121] font-sans"
                  keyboardType="phone-pad"
                />
              </View>

              {/* College */}
              <Text className="text-[#616161] text-sm font-sans mb-2">
                College / Organization
              </Text>
              <View className="bg-[#0500A0]/5 border border-[#E0E0E0] rounded-2xl px-4 py-3">
                <TextInput
                  value={college}
                  onChangeText={setCollege}
                  placeholder="Enter college"
                  placeholderTextColor="#7D6096"
                  className="text-[#212121] font-sans"
                />
              </View>
            </View>

            {/* Quick Actions */}
            <Text className="text-[#212121] text-lg font-bold font-sans mb-4">
              Quick Actions
            </Text>

            {/* Tickets */}
            <TouchableOpacity className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm mb-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <View className="bg-[#0500A0]/10 w-12 h-12 rounded-xl items-center justify-center mr-4">
                    <Ionicons name="ticket-outline" size={24} color="#0500A0" />
                  </View>
                  <View>
                    <Text className="text-[#212121] font-bold font-sans">
                      My Tickets
                    </Text>
                    <Text className="text-[#616161] text-sm font-sans mt-1">
                      View QR & passes
                    </Text>
                  </View>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#7D6096" />
              </View>
            </TouchableOpacity>

            {/* Saved Events */}
            <TouchableOpacity className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm mb-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <View className="bg-[#AC5698]/10 w-12 h-12 rounded-xl items-center justify-center mr-4">
                    <Ionicons name="calendar-outline" size={24} color="#AC5698" />
                  </View>
                  <View>
                    <Text className="text-[#212121] font-bold font-sans">
                      Saved Events
                    </Text>
                    <Text className="text-[#616161] text-sm font-sans mt-1">
                      Your bookmarked events
                    </Text>
                  </View>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#7D6096" />
              </View>
            </TouchableOpacity>

            {/* Help */}
            <TouchableOpacity className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm mb-6">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <View className="bg-[#7D6096]/10 w-12 h-12 rounded-xl items-center justify-center mr-4">
                    <Ionicons name="help-circle-outline" size={24} color="#7D6096" />
                  </View>
                  <View>
                    <Text className="text-[#212121] font-bold font-sans">
                      Help & Support
                    </Text>
                    <Text className="text-[#616161] text-sm font-sans mt-1">
                      Contact organizers
                    </Text>
                  </View>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#7D6096" />
              </View>
            </TouchableOpacity>

            {/* SAVE BUTTON */}
            <TouchableOpacity onPress={handleSave} activeOpacity={0.85}>
              <LinearGradient
                colors={["#0500A0", "#7D6096"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="py-4 rounded-2xl items-center justify-center shadow-xl"
              >
                <Text className="text-white text-base font-bold font-sans">
                  Save Profile
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
