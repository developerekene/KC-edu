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

const LoginScreen: React.FC<any> = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const canGoBack =
    typeof navigation?.canGoBack === "function" && navigation.canGoBack();

  const goToHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Home" }],
    });
  };

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Missing fields", "Please enter email and password");
      return;
    }

    setLoading(true);
    try {
      await authService.handleUserLogin(email, password);
      goToHome();
    } catch {
      // Toast already shown by authService
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* TOP BAR */}
      <View style={styles.header}>
        {canGoBack ? (
          <BackButton onPress={() => navigation.goBack()} />
        ) : (
          <View style={{ width: 40 }} />
        )}
        <Text style={styles.headerBrand}>Knowledge City</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* DARK NAVY HERO BANNER MATCHING HOME SCREEN */}
        <View style={styles.heroCard}>
          <View style={styles.logoWrap}>
            <Image source={appLogo} style={styles.logo} resizeMode="contain" />
          </View>
          <Text style={styles.heroEyebrow}>Member & Mentor Portal</Text>
          <Text style={styles.heroTitle}>Welcome Back</Text>
          <Text style={styles.heroSubtitle}>
            Sign in to continue your 3-year career pathway, tech courses, and mentor sessions.
          </Text>
        </View>

        {/* FORM CARD */}
        <View style={styles.formCard}>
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

          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Password</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate("ForgotPasswordScreen")}
              >
                <Text style={styles.forgotLink}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.inputShell}>
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color="#64748B"
                style={styles.inputIcon}
              />
              <TextInput
                placeholder="Enter your password"
                placeholderTextColor="#94A3B8"
                style={styles.input}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword((prev) => !prev)}
                style={styles.eyeBtn}
                accessibilityLabel={showPassword ? "Hide password" : "Show password"}
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={19}
                  color="#64748B"
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            style={[styles.loginBtn, loading && { opacity: 0.7 }]}
            disabled={loading}
            onPress={handleLogin}
          >
            <Text style={styles.loginText}>
              {loading ? "Signing you in..." : "Sign In"}
            </Text>
            {!loading && (
              <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.82}
            style={styles.guestBtn}
            disabled={loading}
            onPress={goToHome}
          >
            <Text style={styles.guestText}>Browse as Guest</Text>
          </TouchableOpacity>
        </View>

        {/* FOOTER SWITCH */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>New to Knowledge City?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("SignupScreen")}>
            <Text style={styles.signupLink}> Create Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingTop: 36,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  headerBrand: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingTop: 6,
    paddingBottom: 60,
  },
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
  logo: {
    width: 42,
    height: 42,
  },
  heroEyebrow: {
    fontSize: 12,
    fontWeight: "700",
    color: "#93C5FD",
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  heroSubtitle: {
    fontSize: 13.5,
    color: "#CBD5E1",
    lineHeight: 20,
    marginTop: 6,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  inputGroup: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "800",
    color: "#334155",
    marginBottom: 6,
  },
  forgotLink: {
    fontSize: 12.5,
    fontWeight: "800",
    color: "#2563EB",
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
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14.5,
    color: "#0F172A",
  },
  eyeBtn: {
    padding: 6,
  },
  loginBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 6,
  },
  loginText: {
    color: "#FFFFFF",
    fontSize: 15.5,
    fontWeight: "800",
  },
  guestBtn: {
    backgroundColor: "#F8FAFC",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  guestText: {
    color: "#334155",
    fontSize: 14,
    fontWeight: "800",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  footerText: {
    fontSize: 13.5,
    color: "#64748B",
  },
  signupLink: {
    fontSize: 13.5,
    fontWeight: "900",
    color: "#2563EB",
  },
});
