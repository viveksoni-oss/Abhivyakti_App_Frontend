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
// import LogoImage from "../../assets/images/Abhivyakti_Logo.png";
import BackgroundDecoration from "../../components/common/BackgroundDecoration";
import CustomButton from "../../components/common/CustomButton";
import InputField from "../../components/common/InputField";

export default function SignUpScreen() {
  // State management with useState
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  // Manual validation function
  const validate = () => {
    let isValid = true;
    const newErrors = {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    };

    // Name validation
    if (!name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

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

    // Confirm password validation
    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
      isValid = false;
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const onSubmit = () => {
    if (validate()) {
      const data = { name, email, password };
      console.log("Sign Up Data:", data);
      // @ts-ignore
      router.replace("/home");
    }
  };

  const renderFormContent = () => (
    <>
      <Text className="text-2xl font-bold text-[#423eb4] mb-6 font-sans">
        Create Your Account
      </Text>

      <InputField
        label="Full Name"
        placeholder="John Doe"
        icon="person-outline"
        value={name}
        onChangeText={(text: string) => {
          setName(text);
          if (errors.name) setErrors({ ...errors, name: "" });
        }}
        error={errors.name}
      />

      <InputField
        label="Email Address"
        placeholder="you@example.com"
        icon="mail-outline"
        value={email}
        onChangeText={(text: string) => {
          setEmail(text);
          if (errors.email) setErrors({ ...errors, email: "" });
        }}
        error={errors.email}
        keyboardType="email-address"
      />

      <InputField
        label="Password"
        placeholder="Minimum 6 characters"
        icon="lock-closed-outline"
        value={password}
        onChangeText={(text: string) => {
          setPassword(text);
          if (errors.password) setErrors({ ...errors, password: "" });
        }}
        error={errors.password}
        secureTextEntry={!showPassword}
        showPasswordToggle={true}
        showPassword={showPassword}
        onTogglePassword={() => setShowPassword(!showPassword)}
      />

      <InputField
        label="Confirm Password"
        placeholder="Re-enter password"
        icon="lock-closed-outline"
        value={confirmPassword}
        onChangeText={(text: string) => {
          setConfirmPassword(text);
          if (errors.confirmPassword)
            setErrors({ ...errors, confirmPassword: "" });
        }}
        error={errors.confirmPassword}
        secureTextEntry={!showPassword}
      />

      <CustomButton title="Sign Up" onPress={onSubmit} className="mb-6" />

      <View className="flex-row justify-center">
        <Text className="text-[#0500A0] font-sans">
          Already have an account?{" "}
        </Text>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Text className="text-[#0500A0] font-bold font-sans">Sign In</Text>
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
            {/* <LinearGradient
              colors={["#6c3231", "#8a4544"]}
              className="w-32 h-32 rounded-3xl items-center justify-center shadow-2xl shadow-primary/50"
            > */}
              {/* <Image
                source={LogoImage}
                className="w-20 h-20"
                resizeMode="contain"
              /> */}
            {/* </LinearGradient> */}

            <Text className="text-4xl font-bold text-[#0500A0] mt-8 font-sans">
              Abhivyakti
            </Text>
            <Text className="text-[#0500A0] text-lg font-sans tracking-widest uppercase">
              IIT Kanpur
            </Text>

            <Text className="text-2xl text-[#270e85bb] font-semibold absolute bottom-8 font-sans">
              Join Us Today 🎉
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
