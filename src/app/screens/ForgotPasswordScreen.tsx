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
        <TouchableOpacity
          onPress={() => {
            if (step === "email") navigation.goBack();
            else navigation.navigate("LoginScreen");
          }}
        >
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {step === "email" ? (
            <>
              <View style={styles.avatar}>
                <Image
                  source={appLogo}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.title}>Forgot Password?</Text>
              <Text style={styles.subtitle}>
                No worries! Enter your email and we'll send you a reset link.
              </Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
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

              <TouchableOpacity
                style={[styles.primaryBtn, loading && { opacity: 0.7 }]}
                disabled={loading}
                onPress={handleSendResetLink}
              >
                <Text style={styles.primaryBtnText}>
                  {loading ? "Sending Reset Link..." : "Send Reset Link"}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <View style={[styles.avatar, styles.successAvatar]}>
                <Ionicons name="checkmark" size={38} color="#FFFFFF" />
              </View>
              <Text style={styles.title}>Reset Link Sent!</Text>
              <Text style={styles.subtitle}>
                We sent a password reset link to{"\n"}
                <Text style={styles.emailHighlight}>{email}</Text>
              </Text>

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => navigation.navigate("LoginScreen")}
              >
                <Text style={styles.primaryBtnText}>Back to Login</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={() => setStep("email")}
              >
                <Text style={styles.secondaryBtnText}>Try a different email</Text>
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
  container: { flex: 1, backgroundColor: "#FFFFFF", paddingTop: 36 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  back: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  scrollContainer: { flex: 1, paddingHorizontal: 16 },
  card: {
    backgroundColor: "#EEF2FF",
    padding: 24,
    borderRadius: 20,
    marginTop: 20,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E0E7FF",
    overflow: "hidden",
  },
  logo: { width: 68, height: 68 },
  successAvatar: { backgroundColor: "#10B981", borderColor: "#10B981" },
  title: {
    fontSize: 22,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#475569",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 22,
  },
  emailHighlight: { color: "#2563EB", fontWeight: "800" },
  inputGroup: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: "700", color: "#475569", marginBottom: 6 },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    color: "#0F172A",
  },
  primaryBtn: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },
  primaryBtnText: { color: "#FFFFFF", fontSize: 16, fontWeight: "900" },
  secondaryBtn: { paddingVertical: 14, alignItems: "center", marginTop: 4 },
  secondaryBtnText: { fontSize: 14, fontWeight: "800", color: "#2563EB" },
  stepDots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginTop: 24,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#CBD5E1",
  },
  dotActive: { width: 24, backgroundColor: "#2563EB" },
});
