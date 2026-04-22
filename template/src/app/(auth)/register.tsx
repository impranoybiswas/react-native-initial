import React, { useState } from "react";
import { View, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react-native";
import { Screen } from "@/components/layout/Screen";
import { Button, Input, Typography, Divider } from "@/components/ui";
import { useAuthStore } from "@/store/useAuthStore";
import { useTheme } from "@/hooks/useTheme";

export default function RegisterScreen() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  const { colors } = useTheme();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Min 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setIsLoading(true);
    try {
      // TODO: Replace with real API call
      await new Promise((r) => setTimeout(r, 1000));
      await setUser(
        { id: "1", name, email, createdAt: new Date().toISOString() },
        "mock-token-123"
      );
      router.replace("/(tabs)");
    } catch {
      Alert.alert("Error", "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen scrollable padded>
      <View className="flex-1 justify-center gap-8 py-10">

        {/* Header */}
        <View className="gap-2">
          <Typography variant="h2">Create account ✨</Typography>
          <Typography muted>Fill in the details to get started</Typography>
        </View>

        {/* Form */}
        <View className="gap-4">
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            error={errors.name}
            leftIcon={<User size={18} color={colors.muted} />}
          />

          <Input
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
            leftIcon={<Mail size={18} color={colors.muted} />}
          />

          <Input
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            error={errors.password}
            leftIcon={<Lock size={18} color={colors.muted} />}
            rightIcon={
              <TouchableOpacity onPress={() => setShowPassword((v) => !v)}>
                {showPassword
                  ? <EyeOff size={18} color={colors.muted} />
                  : <Eye size={18} color={colors.muted} />
                }
              </TouchableOpacity>
            }
          />
        </View>

        {/* Submit */}
        <View className="gap-4">
          <Button
            label="Create Account"
            onPress={handleRegister}
            isLoading={isLoading}
            size="lg"
          />

          <Divider label="or" />

          <View className="flex-row justify-center gap-1">
            <Typography muted>Already have an account?</Typography>
            <TouchableOpacity onPress={() => router.back()}>
              <Typography className="text-primary-600 font-semibold">
                Sign in
              </Typography>
            </TouchableOpacity>
          </View>
        </View>

      </View>
    </Screen>
  );
}
