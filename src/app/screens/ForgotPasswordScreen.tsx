import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { authService } from "../redux/configration/auth.service";
import appLogo from "../utils/Constants/appLogo";
import BackButton from "../components/common/BackButton";

type Step = "email" | "sent";

const ForgotPasswordScreen: React.FC<any> = ({ navigation }) => {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendResetLink = async () => {
    if (!email.trim()) {
      Alert.alert("Missing field", "Please enter your email address");
      return;
    }
    setLoading(true);
    const ok = await authService.handleForgotPassword(email);
    setLoading(false);
    if (ok) {
      setStep("sent");
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <BackButton
          onPress={() => {
            if (step === "email") navigation.goBack();
            else navigation.navigate("LoginScreen");
          }}
        />
        <Text style={styles.headerBrand}>Account Recovery</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.heroCard}>
          <View
            style={[
              styles.logoWrap,
              step === "sent" && styles.successLogoWrap,
            ]}
          >
            {step === "email" ? (
              <Image
                source={appLogo}
                style={styles.logo}
                resizeMode="contain"
              />
            ) : (
              <Ionicons name="checkmark" size={30} color="#FFFFFF" />
            )}
          </View>
          <Text style={styles.heroEyebrow}>
            {step === "email" ? "Step 1 of 2" : "Step 2 of 2"}
          </Text>
          <Text style={styles.heroTitle}>
            {step === "email" ? "Forgot Password?" : "Reset Link Sent"}
          </Text>
          <Text style={styles.heroSubtitle}>
            {step === "email"
              ? "Enter your account email and we'll send you a secure password recovery link."
              : `We sent a recovery link to ${email}. Check your inbox and spam folder.`}
          </Text>
        </View>

        <View style={styles.formCard}>
          {step === "email" ? (
            <>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <View style={styles.inputShell}>
                  <Ionicons
                    name="mail-outline"
                    size={18}
                    color="#64748B"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    placeholder="you@example.com"
                    placeholderTextColor="#94A3B8"
                    style={styles.input}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={0.88}
                style={[styles.primaryBtn, loading && { opacity: 0.7 }]}
                disabled={loading}
                onPress={handleSendResetLink}
              >
                <Text style={styles.primaryBtnText}>
                  {loading ? "Sending Reset Link..." : "Send Reset Link"}
                </Text>
                {!loading && (
                  <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
                )}
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity
                activeOpacity={0.88}
                style={styles.primaryBtn}
                onPress={() => navigation.navigate("LoginScreen")}
              >
                <Text style={styles.primaryBtnText}>Return to Sign In</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={() => setStep("email")}
              >
                <Text style={styles.secondaryBtnText}>
                  Try a different email
                </Text>
              </TouchableOpacity>
            </>
          )}

          <View style={styles.stepDots}>
            <View style={[styles.dot, step === "email" && styles.dotActive]} />
            <View style={[styles.dot, step === "sent" && styles.dotActive]} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", paddingTop: 36 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  headerBrand: { fontSize: 16, fontWeight: "900", color: "#0F172A" },
  scrollContainer: { flex: 1, paddingHorizontal: 16 },
  scrollContent: { paddingTop: 6, paddingBottom: 60 },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 24,
    padding: 22,
    marginBottom: 16,
  },
  logoWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  successLogoWrap: {
    backgroundColor: "#10B981",
  },
  logo: { width: 42, height: 42 },
  heroEyebrow: {
    fontSize: 12,
    fontWeight: "700",
    color: "#93C5FD",
    marginBottom: 4,
  },
  heroTitle: { fontSize: 23, fontWeight: "900", color: "#FFFFFF" },
  heroSubtitle: {
    fontSize: 13.5,
    color: "#CBD5E1",
    lineHeight: 20,
    marginTop: 6,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  inputGroup: { marginBottom: 16 },
  label: {
    fontSize: 13,
    fontWeight: "800",
    color: "#334155",
    marginBottom: 6,
  },
  inputShell: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, paddingVertical: 14, fontSize: 14.5, color: "#0F172A" },
  primaryBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryBtnText: { color: "#FFFFFF", fontSize: 15.5, fontWeight: "800" },
  secondaryBtn: { paddingVertical: 14, alignItems: "center", marginTop: 6 },
  secondaryBtnText: { fontSize: 14, fontWeight: "800", color: "#2563EB" },
  stepDots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: 22,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#CBD5E1",
  },
  dotActive: { width: 24, backgroundColor: "#2563EB" },
});
