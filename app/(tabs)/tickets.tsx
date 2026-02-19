import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import ScreenLayout from "../../components/common/ScreenLayout";

export default function Tickets() {
  return (
    <ScreenLayout
      title="Tickets"
      subtitle="Your entry pass for Abhivyakti'26"
      gradientColors={["#0500A0", "#7D6096"]}
    >
      {/* QR Ticket Section */}
      <View className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm mb-6">
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center">
            <View className="bg-[#0500A0]/10 p-3 rounded-xl mr-3">
              <Ionicons name="qr-code-outline" size={22} color="#0500A0" />
            </View>

            <View>
              <Text className="text-[#212121] font-bold text-base font-sans">
                Your QR Pass
              </Text>
              <Text className="text-[#616161] text-sm font-sans mt-1">
                Scan this at the entry gate
              </Text>
            </View>
          </View>

          <Ionicons name="shield-checkmark-outline" size={22} color="#7D6096" />
        </View>

        {/* Fake QR Box (for now) */}
        <View className="bg-[#F5F5F5] rounded-2xl h-56 items-center justify-center border border-[#E0E0E0]">
          <Ionicons name="qr-code" size={140} color="#0500A0" />
          <Text className="text-[#616161] text-xs font-sans mt-2">
            QR will appear here after login
          </Text>
        </View>

        {/* Ticket Info */}
        <View className="mt-5">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-[#616161] text-sm font-sans">Name</Text>
            <Text className="text-[#212121] font-bold font-sans">
              Guest User
            </Text>
          </View>

          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-[#616161] text-sm font-sans">Pass Type</Text>
            <Text className="text-[#212121] font-bold font-sans">
              General Entry
            </Text>
          </View>

          <View className="flex-row items-center justify-between">
            <Text className="text-[#616161] text-sm font-sans">Valid For</Text>
            <Text className="text-[#212121] font-bold font-sans">
              Jan 17 - Jan 19
            </Text>
          </View>
        </View>
      </View>

      {/* Instructions Section */}
      <View className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm mb-6">
        <Text className="text-[#212121] text-lg font-bold font-sans mb-3">
          How it works
        </Text>

        <View className="flex-row items-start mb-3">
          <Ionicons name="checkmark-circle" size={20} color="#AC5698" />
          <Text className="text-[#616161] text-sm font-sans ml-2 flex-1">
            Show this QR at the entry gate.
          </Text>
        </View>

        <View className="flex-row items-start mb-3">
          <Ionicons name="checkmark-circle" size={20} color="#AC5698" />
          <Text className="text-[#616161] text-sm font-sans ml-2 flex-1">
            The volunteer will scan it and verify your access.
          </Text>
        </View>

        <View className="flex-row items-start">
          <Ionicons name="checkmark-circle" size={20} color="#AC5698" />
          <Text className="text-[#616161] text-sm font-sans ml-2 flex-1">
            Once scanned successfully, you can enter the event.
          </Text>
        </View>
      </View>

      {/* Download Button */}
      <TouchableOpacity activeOpacity={0.85}>
        <LinearGradient
          colors={["#0500A0", "#7D6096"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          className="py-4 rounded-2xl flex-row items-center justify-center shadow-xl"
        >
          <Ionicons name="download-outline" size={20} color="white" />
          <Text className="text-white text-base font-bold ml-2 font-sans">
            Download Ticket
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </ScreenLayout>
  );
}
