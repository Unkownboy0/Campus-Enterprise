import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const QUICK_LOGINS = [
  { label: "Student", email: "student@aec.edu", icon: "S", color: "#1565C0" },
  { label: "Faculty", email: "faculty@aec.edu", icon: "F", color: "#0EA5E9" },
  { label: "HOD", email: "hod@aec.edu", icon: "H", color: "#7C3AED" },
  { label: "Admin", email: "admin@aec.edu", icon: "A", color: "#D97706" },
];

export default function LoginScreen() {
  const { login } = useAuth();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (emailOverride?: string) => {
    const e = (emailOverride ?? email).trim().toLowerCase();
    const p = emailOverride ? "aec123" : password.trim();
    if (!e || !p) { setError("Enter email and password"); return; }
    setError("");
    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const result = await login(e, p);
    setLoading(false);
    if (!result.success) {
      setError(result.error ?? "Login failed");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace("/");
    }
  };

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <LinearGradient colors={["#0A1628", "#1E3A5F", "#0A1628"]} style={{ flex: 1 }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[styles.scroll, { paddingTop: topPad + 24, paddingBottom: insets.bottom + 32 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Image source={require("@/assets/images/icon.png")} style={styles.iconImg} resizeMode="contain" />
            </View>
            <Text style={styles.appName}>AEC</Text>
            <Text style={styles.tagline}>Al-Ameen Engineering College</Text>
            <Text style={styles.developed}>Developed by Geetorus</Text>
          </View>

          {/* Form Card */}
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <Text style={[styles.title, { color: colors.foreground }]}>Welcome Back</Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Sign in to your account</Text>

            {error ? (
              <View style={[styles.errorBox, { backgroundColor: "#FEF2F2", borderColor: colors.destructive }]}>
                <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text>
              </View>
            ) : null}

            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.muted }]}>
              <Text style={[styles.inputLabel, { color: colors.mutedForeground }]}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="your@email.com"
                placeholderTextColor={colors.mutedForeground}
                autoCapitalize="none"
                keyboardType="email-address"
                style={[styles.input, { color: colors.foreground }]}
              />
            </View>

            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.muted }]}>
              <Text style={[styles.inputLabel, { color: colors.mutedForeground }]}>Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={colors.mutedForeground}
                secureTextEntry
                style={[styles.input, { color: colors.foreground }]}
                onSubmitEditing={() => handleLogin()}
              />
            </View>

            <Pressable
              onPress={() => handleLogin()}
              disabled={loading}
              style={({ pressed }) => [
                styles.loginBtn,
                { backgroundColor: colors.primary, opacity: pressed || loading ? 0.8 : 1 },
              ]}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.loginBtnText}>Sign In</Text>
              )}
            </Pressable>
          </View>

          {/* Quick Demo Login */}
          <View style={styles.demoSection}>
            <Text style={styles.demoLabel}>Demo Quick Login</Text>
            <View style={styles.demoGrid}>
              {QUICK_LOGINS.map((q) => (
                <Pressable
                  key={q.email}
                  onPress={() => handleLogin(q.email)}
                  style={({ pressed }) => [
                    styles.demoBtn,
                    { backgroundColor: q.color + "22", borderColor: q.color + "55", opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <View style={[styles.demoIcon, { backgroundColor: q.color }]}>
                    <Text style={styles.demoIconText}>{q.icon}</Text>
                  </View>
                  <Text style={[styles.demoBtnLabel, { color: "#FFFFFF" }]}>{q.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, paddingHorizontal: 24 },
  header: { alignItems: "center", marginBottom: 32 },
  iconContainer: { width: 80, height: 80, borderRadius: 20, overflow: "hidden", marginBottom: 16, backgroundColor: "#1E3A5F" },
  iconImg: { width: 80, height: 80 },
  appName: { fontSize: 36, fontFamily: "Inter_700Bold", color: "#FFFFFF", letterSpacing: 4 },
  tagline: { fontSize: 14, fontFamily: "Inter_500Medium", color: "#93C5FD", marginTop: 4, textAlign: "center" },
  developed: { fontSize: 11, fontFamily: "Inter_400Regular", color: "#64748B", marginTop: 6 },
  card: { borderRadius: 20, padding: 24, marginBottom: 24, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
  title: { fontSize: 22, fontFamily: "Inter_700Bold", marginBottom: 4 },
  subtitle: { fontSize: 14, fontFamily: "Inter_400Regular", marginBottom: 20 },
  errorBox: { borderRadius: 8, padding: 10, marginBottom: 16, borderWidth: 1 },
  errorText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  inputWrapper: { borderRadius: 12, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 10, marginBottom: 14 },
  inputLabel: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 4 },
  input: { fontSize: 16, fontFamily: "Inter_400Regular", paddingVertical: 0 },
  loginBtn: { borderRadius: 12, paddingVertical: 14, alignItems: "center", marginTop: 8 },
  loginBtnText: { color: "#FFFFFF", fontSize: 16, fontFamily: "Inter_600SemiBold" },
  demoSection: { alignItems: "center" },
  demoLabel: { color: "#94A3B8", fontSize: 12, fontFamily: "Inter_500Medium", marginBottom: 12, letterSpacing: 0.5 },
  demoGrid: { flexDirection: "row", gap: 10, flexWrap: "wrap", justifyContent: "center" },
  demoBtn: { flexDirection: "row", alignItems: "center", borderRadius: 10, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 10, gap: 8 },
  demoIcon: { width: 24, height: 24, borderRadius: 6, alignItems: "center", justifyContent: "center" },
  demoIconText: { color: "#FFF", fontSize: 12, fontFamily: "Inter_700Bold" },
  demoBtnLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
});
