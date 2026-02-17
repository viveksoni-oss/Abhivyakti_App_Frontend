import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
// @ts-ignore
import LogoImage from "../../assets/images/Abhivyakti_Logo.png";
import BackgroundDecoration from "../../components/common/BackgroundDecoration";
import CustomButton from "../../components/common/CustomButton";
import InputField from "../../components/common/InputField";

export default function SignInScreen() {
  // State management with useState
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  // Manual validation function
  const validate = () => {
    let isValid = true;
    const newErrors = { email: "", password: "" };

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
      isValid = false;
    }

    // Password validation
    if (!password) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const onSubmit = () => {
    if (validate()) {
      const data = { email, password };
      console.log("Login Data:", data);
      // @ts-ignore
      router.replace("/home");
    }
  };

  const renderFormContent = () => (
    <>
      <Text className="text-2xl font-bold text-white mb-6 font-sans">
        Sign In to Continue
      </Text>

      <InputField
        label="Email Address"
        placeholder="you@example.com"
        icon="mail-outline"
        value={email}
        onChangeText={(text: string) => {
          setEmail(text);
          // Clear error when user starts typing
          if (errors.email) setErrors({ ...errors, email: "" });
        }}
        error={errors.email}
        keyboardType="email-address"
      />

      <InputField
        label="Password"
        placeholder="Enter your password"
        icon="lock-closed-outline"
        value={password}
        onChangeText={(text: string) => {
          setPassword(text);
          // Clear error when user starts typing
          if (errors.password) setErrors({ ...errors, password: "" });
        }}
        error={errors.password}
        secureTextEntry={!showPassword}
        showPasswordToggle={true}
        showPassword={showPassword}
        onTogglePassword={() => setShowPassword(!showPassword)}
      />

      <TouchableOpacity className="items-end mb-6" activeOpacity={0.7}>
        <Text className="text-neutral-200 text-sm font-medium font-sans">
          Forgot Password?
        </Text>
      </TouchableOpacity>

      <CustomButton title="Sign In" onPress={onSubmit} className="mb-6" />

      <View className="flex-row justify-center">
        <Text className="text-neutral-200 font-sans">
          Don't have an account?{" "}
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/(auth)/signup")}
          activeOpacity={0.7}
        >
          <Text className="text-highlight font-bold font-sans">Sign Up</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <View className="flex-1 bg-neutral-900">
      <BackgroundDecoration />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets={true}
        >
          {/* Header Section */}
          <View className="relative w-full h-[320px] items-center justify-center px-6 pt-12">
            <LinearGradient
              colors={["#6c3231", "#8a4544"]}
              className="w-32 h-32 rounded-3xl items-center justify-center shadow-2xl shadow-primary/50"
            >
              <Image
                source={LogoImage}
                className="w-20 h-20"
                resizeMode="contain"
              />
            </LinearGradient>

            <Text className="text-4xl font-bold text-white mt-8 font-sans">
              Abhivyakti
            </Text>
            <Text className="text-neutral-200 text-lg mt-2 font-sans tracking-widest uppercase">
              IIT Kanpur
            </Text>

            <Text className="text-2xl text-white font-semibold absolute bottom-8 left-8 font-sans">
              Welcome Back 👋
            </Text>
          </View>

          {/* Form Section */}
          <View className="px-6">
            {Platform.OS === "web" ? (
              <View className="rounded-3xl overflow-hidden bg-white/5 border border-white/10 p-6 backdrop-blur-xl">
                {renderFormContent()}
              </View>
            ) : (
              <BlurView
                intensity={30}
                tint="dark"
                experimentalBlurMethod="dimezisBlurView"
                className="rounded-3xl overflow-hidden"
              >
                <LinearGradient
                  colors={[
                    "rgba(255, 255, 255, 0.05)",
                    "rgba(255, 255, 255, 0.02)",
                  ]}
                  className="p-6"
                >
                  {renderFormContent()}
                </LinearGradient>
              </BlurView>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
