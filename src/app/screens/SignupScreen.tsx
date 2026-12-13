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
import { CAREER_TRACKS } from "../utils/Constants/careerPathways";
import { CareerTrackId } from "../utils/TypesAndInterface/TypesAndInterface";

const CustomInput = ({
  label,
  icon,
  value,
  onChangeText,
  rightSlot,
  ...props
}: any) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputShell}>
      {icon && (
        <Ionicons
          name={icon}
          size={18}
          color="#64748B"
          style={styles.inputIcon}
        />
      )}
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor="#94A3B8"
        {...props}
      />
      {rightSlot}
    </View>
  </View>
);

const SignupScreen: React.FC<any> = ({ navigation }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [selectedTrackId, setSelectedTrackId] = useState<CareerTrackId>(
    "frontend-engineering"
  );

  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSignup = async () => {
    const { firstName, lastName, email, password, confirmPassword } = formData;

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      return Alert.alert("Error", "Please fill all fields");
    }

    if (password.length < 6) {
      return Alert.alert(
        "Weak Password",
        "Password must be at least 6 characters"
      );
    }

    if (password !== confirmPassword) {
      return Alert.alert("Error", "Passwords do not match");
    }

    setSubmitting(true);
    const res = await authService.handleUserRegistration({
      ...formData,
      careerTrackId: selectedTrackId,
    });
    setSubmitting(false);

    if (res?.success) {
      navigation.reset({
        index: 0,
        routes: [{ name: "Home" }],
      });
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* TOP BAR */}
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} />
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
          <View style={styles.heroTopRow}>
            <View style={styles.logoWrap}>
              <Image
                source={appLogo}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroEyebrow}>Start Your Journey</Text>
              <Text style={styles.heroTitle}>Create Account</Text>
            </View>
          </View>
          <Text style={styles.heroSubtitle}>
            Join as a Member to unlock 8 tech courses, structured 3-year career pathways, and your path to Verified Mentor status.
          </Text>
        </View>

        {/* FORM CARD */}
        <View style={styles.formCard}>
          <View style={styles.nameRow}>
            <View style={{ flex: 1 }}>
              <CustomInput
                label="First Name"
                icon="person-outline"
                placeholder="John"
                value={formData.firstName}
                onChangeText={(text: string) =>
                  handleInputChange("firstName", text)
                }
              />
            </View>
            <View style={{ flex: 1 }}>
              <CustomInput
                label="Last Name"
                placeholder="Doe"
                value={formData.lastName}
                onChangeText={(text: string) =>
                  handleInputChange("lastName", text)
                }
              />
            </View>
          </View>

          <CustomInput
            label="Email Address"
            icon="mail-outline"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={formData.email}
            onChangeText={(text: string) => handleInputChange("email", text)}
          />

          <CustomInput
            label="Password"
            icon="lock-closed-outline"
            placeholder="Min. 6 characters"
            secureTextEntry={!showPassword}
            value={formData.password}
            onChangeText={(text: string) => handleInputChange("password", text)}
            rightSlot={
              <TouchableOpacity
                onPress={() => setShowPassword((prev) => !prev)}
                style={styles.eyeBtn}
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={19}
                  color="#64748B"
                />
              </TouchableOpacity>
            }
          />

          <CustomInput
            label="Confirm Password"
            icon="shield-checkmark-outline"
            placeholder="Re-enter password"
            secureTextEntry={!showPassword}
            value={formData.confirmPassword}
            onChangeText={(text: string) =>
              handleInputChange("confirmPassword", text)
            }
          />

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Primary Career Field</Text>
            <Text style={styles.trackHelper}>
              Personalizes your courses and 3-year roadmap (changeable anytime in Profile)
            </Text>
            <View style={styles.trackGrid}>
              {CAREER_TRACKS.map((track) => {
                const active = selectedTrackId === track.id;
                return (
                  <TouchableOpacity
                    key={track.id}
                    style={[
                      styles.trackBtn,
                      active && styles.trackBtnActive,
                    ]}
                    onPress={() => setSelectedTrackId(track.id)}
                  >
                    <Text
                      style={[
                        styles.trackBtnText,
                        active && styles.trackBtnTextActive,
                      ]}
                    >
                      {track.shortName}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <TouchableOpacity
            style={styles.termsRow}
            onPress={() => setAcceptedTerms(!acceptedTerms)}
          >
            <View
              style={[styles.checkbox, acceptedTerms && styles.checkboxActive]}
            >
              {acceptedTerms && (
                <Ionicons name="checkmark" size={14} color="#FFFFFF" />
              )}
            </View>
            <Text style={styles.termsText}>
              I agree to Knowledge City's Terms & Community Guidelines
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.88}
            style={[
              styles.signupBtn,
              (!acceptedTerms || submitting) && { opacity: 0.55 },
            ]}
            onPress={handleSignup}
            disabled={!acceptedTerms || submitting}
          >
            <Text style={styles.signupText}>
              {submitting ? "Creating Account..." : "Create Free Account"}
            </Text>
            {!submitting && (
              <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.82}
            style={styles.guestBtn}
            disabled={submitting}
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: "Home" }],
              })
            }
          >
            <Text style={styles.guestText}>Browse as Guest</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("LoginScreen")}>
            <Text style={styles.loginLink}> Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignupScreen;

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
    padding: 20,
    marginBottom: 16,
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 10,
  },
  logoWrap: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 38,
    height: 38,
  },
  heroEyebrow: {
    fontSize: 12,
    fontWeight: "700",
    color: "#93C5FD",
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 2,
  },
  heroSubtitle: {
    fontSize: 13,
    color: "#CBD5E1",
    lineHeight: 19,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  nameRow: {
    flexDirection: "row",
    gap: 10,
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 12.5,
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
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 14,
    color: "#0F172A",
  },
  eyeBtn: {
    padding: 6,
  },
  trackHelper: {
    fontSize: 11.5,
    color: "#64748B",
    marginBottom: 8,
  },
  trackGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  trackBtn: {
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  trackBtnActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  trackBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
  },
  trackBtnTextActive: {
    color: "#FFFFFF",
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 18,
    gap: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: "#CBD5E1",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  checkboxActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  termsText: {
    flex: 1,
    fontSize: 12.5,
    color: "#475569",
    lineHeight: 18,
  },
  signupBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  signupText: {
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
  loginLink: {
    fontSize: 13.5,
    fontWeight: "900",
    color: "#2563EB",
  },
});