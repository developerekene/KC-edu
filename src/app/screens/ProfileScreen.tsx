import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import { useSelector } from "react-redux";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  authService,
  getMentorEligibility,
} from "../redux/configration/auth.service";
import appLogo from "../utils/Constants/appLogo";

const ProfileScreen: React.FC<any> = ({ navigation }) => {
  const user = useSelector((state: any) => state.user);
  const allCourses = useSelector((state: any) => state.courses || []);

  const fullName =
    `${user.firstName} ${user.middleName || ""} ${user.lastName}`.trim();

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState({
    gender: user.gender || "",
    dateOfBirth: user.dateOfBirth || "",
    country: user.country || "",
    secondaryEmail: user.secondaryEmail || "",
    phone: user.phone || "",
    city: user.city || "",
    state: user.state || "",
    position: user.position || "",
    department: user.department || "",
    employeeId: user.employeeId || "",
    workLocation: user.workLocation || "",
    employmentStatus: user.employmentStatus || "",
  });

  useEffect(() => {
    setDraft({
      gender: user.gender || "",
      dateOfBirth: user.dateOfBirth || "",
      country: user.country || "",
      secondaryEmail: user.secondaryEmail || "",
      phone: user.phone || "",
      city: user.city || "",
      state: user.state || "",
      position: user.position || "",
      department: user.department || "",
      employeeId: user.employeeId || "",
      workLocation: user.workLocation || "",
      employmentStatus: user.employmentStatus || "",
    });
  }, [user]);

  const toggleEdit = async () => {
    if (!user?.isLoggedIn) return;
    if (isEditing) {
      await authService.updatePrimaryInformation(draft);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const isMentor = user?.isLoggedIn && user?.userType === "mentor";
  const { metCount, totalCount } = getMentorEligibility(user);
  const mentorCourses = allCourses.filter(
    (c: any) => c.instructorId && c.instructorId === user.uniqueId
  );

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        {user?.isLoggedIn && (
          <TouchableOpacity onPress={toggleEdit}>
            <Ionicons
              name={isEditing ? "checkmark-outline" : "create-outline"}
              size={22}
              color="#0F172A"
            />
          </TouchableOpacity>
        )}
      </View>

      {/* PROFILE CARD */}
      <View style={styles.profileCard}>
        {user?.isLoggedIn ? (
          <>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{user.initials || "U"}</Text>
            </View>

            <Text style={styles.name}>{fullName || "Unnamed User"}</Text>
            <View
              style={[
                styles.rolePill,
                isMentor ? styles.rolePillMentor : styles.rolePillMember,
              ]}
            >
              <Text
                style={[
                  styles.rolePillText,
                  isMentor
                    ? styles.rolePillTextMentor
                    : styles.rolePillTextMember,
                ]}
              >
                {isMentor ? "Mentor" : "Member"}
              </Text>
            </View>

            <Text style={styles.email}>{user.email}</Text>
          </>
        ) : (
          <>
            <View style={[styles.avatar, styles.guestAvatar]}>
              <Image source={appLogo} style={styles.guestLogo} resizeMode="contain" />
            </View>

            <Text style={styles.name}>Welcome!</Text>
            <Text style={styles.role}>
              Sign in as a Member or upgrade to Mentor
            </Text>

            <View style={styles.authActions}>
              <TouchableOpacity
                style={styles.loginBtn}
                onPress={() => navigation.navigate("LoginScreen")}
              >
                <Text style={styles.loginText}>Login</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.signupBtn}
                onPress={() => navigation.navigate("SignupScreen")}
              >
                <Text style={styles.signupText}>Sign Up</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.guestContinueBtn}
              onPress={() =>
                navigation.reset({
                  index: 0,
                  routes: [{ name: "Home" }],
                })
              }
            >
              <Text style={styles.guestContinueText}>Continue as Guest</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* SCROLLABLE INFORMATION */}
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {user?.isLoggedIn && (
          <>
            {/* ROLE & MENTOR STATUS */}
            <View style={styles.roleCard}>
              <Text style={styles.sectionTitle}>
                {isMentor ? "Mentor Studio" : "Member to Mentor Path"}
              </Text>

              <View style={styles.progressGrid}>
                <View style={styles.progressMiniBox}>
                  <Text style={styles.progressMiniVal}>
                    {user.completedCourses?.length || 0}
                  </Text>
                  <Text style={styles.progressMiniLabel}>Courses Done</Text>
                </View>
                <View style={styles.progressMiniBox}>
                  <Text style={styles.progressMiniVal}>
                    {user.passedTests?.length || 0}
                  </Text>
                  <Text style={styles.progressMiniLabel}>Tests Passed</Text>
                </View>
                <View style={styles.progressMiniBox}>
                  <Text style={styles.progressMiniVal}>
                    {user.completedChallenges?.length || 0}
                  </Text>
                  <Text style={styles.progressMiniLabel}>Challenges</Text>
                </View>
              </View>

              {isMentor ? (
                <View style={{ marginTop: 12 }}>
                  <Text style={styles.mentorInfoText}>
                    Published Courses: {mentorCourses.length}
                  </Text>
                  <TouchableOpacity
                    style={styles.roleActionBtn}
                    onPress={() => navigation.navigate("CreateCoursePage")}
                  >
                    <Text style={styles.roleActionBtnText}>
                      + Create & Sell Course
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.secondaryRoleBtn}
                    onPress={() => navigation.navigate("BecomeMentorScreen")}
                  >
                    <Text style={styles.secondaryRoleBtnText}>
                      Open Mentor Dashboard →
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={{ marginTop: 12 }}>
                  <Text style={styles.mentorInfoText}>
                    Email: {user.verifiedEmail ? "Verified ✓" : "Unverified"} ·{" "}
                    KYC:{" "}
                    {user.kycVerified ||
                    user.kycVerification?.status === "verified"
                      ? "Verified ✓"
                      : "Pending"}
                  </Text>
                  <Text style={[styles.mentorInfoText, { marginTop: 4 }]}>
                    Members can learn and take courses. Fulfill {totalCount}{" "}
                    criteria ({metCount}/{totalCount} complete) to unlock course
                    creation & selling.
                  </Text>
                  {!user.verifiedEmail && (
                    <TouchableOpacity
                      style={styles.secondaryRoleBtn}
                      onPress={() =>
                        authService.resendAndRefreshEmailVerification()
                      }
                    >
                      <Text style={styles.secondaryRoleBtnText}>
                        Send / Check Email Verification
                      </Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    style={styles.roleActionBtn}
                    onPress={() => navigation.navigate("BecomeMentorScreen")}
                  >
                    <Text style={styles.roleActionBtnText}>
                      Become a Mentor ({metCount}/{totalCount}) →
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* PERSONAL INFO */}
            <Section title="Personal Information">
              <InfoRow
                label="Gender"
                value={draft.gender}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, gender: v }))
                }
              />
              <InfoRow
                label="Date of Birth"
                value={draft.dateOfBirth}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, dateOfBirth: v }))
                }
              />
              <InfoRow
                label="Nationality"
                value={draft.country}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, country: v }))
                }
              />
            </Section>

            {/* CONTACT INFO */}
            <Section title="Contact Information">
              <InfoRow label="Primary Email" value={user.email} editable={false} />
              <InfoRow
                label="Secondary Email"
                value={draft.secondaryEmail}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, secondaryEmail: v }))
                }
              />
              <InfoRow
                label="Phone"
                value={draft.phone}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, phone: v }))
                }
              />
              <InfoRow
                label="City"
                value={draft.city}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, city: v }))
                }
              />
              <InfoRow
                label="State"
                value={draft.state}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, state: v }))
                }
              />
            </Section>

            {/* WORK INFO */}
            <Section title="Work Information">
              <InfoRow
                label="Position"
                value={draft.position}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, position: v }))
                }
              />
              <InfoRow
                label="Department"
                value={draft.department}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, department: v }))
                }
              />
              <InfoRow
                label="Employee ID"
                value={draft.employeeId}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, employeeId: v }))
                }
              />
              <InfoRow
                label="Work Location"
                value={draft.workLocation}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, workLocation: v }))
                }
              />
              <InfoRow
                label="Employment Status"
                value={draft.employmentStatus}
                editable={isEditing}
                onChangeText={(v: string) =>
                  setDraft((p) => ({ ...p, employmentStatus: v }))
                }
              />
            </Section>

            {/* SKILLS */}
            <Section title="Skills">
              {user.skills.length === 0 ? (
                <Text style={styles.emptyText}>No skills added yet</Text>
              ) : (
                <View style={styles.chips}>
                  {user.skills.map((skill: string, index: number) => (
                    <View key={index} style={styles.chip}>
                      <Text style={styles.chipText}>{skill}</Text>
                    </View>
                  ))}
                </View>
              )}
            </Section>

            {/* CERTIFICATIONS */}
            <Section title="Certifications">
              {user.certifications.length === 0 ? (
                <Text style={styles.emptyText}>No certifications added</Text>
              ) : (
                user.certifications.map((cert: string, index: number) => (
                  <Text key={index} style={styles.listItem}>
                    • {cert}
                  </Text>
                ))
              )}
            </Section>

            {/* LOGOUT */}
            <TouchableOpacity
              style={styles.logoutBtn}
              onPress={async () => {
                await authService.handleUserSignout();
                navigation.reset({
                  index: 0,
                  routes: [{ name: "Home" }],
                });
              }}
            >
              <Ionicons name="log-out-outline" size={20} color="#EF4444" />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const InfoRow = ({ label, value, editable, onChangeText }: any) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      {editable ? (
        <TextInput
          style={[
            styles.value,
            { borderBottomWidth: 1, borderColor: "#CBD5E1", minWidth: 140, textAlign: "right" },
          ]}
          value={value}
          onChangeText={onChangeText}
        />
      ) : (
        <Text style={styles.value}>{value || "-"}</Text>
      )}
    </View>
  );
};

const Section = ({ title, children }: any) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 16, paddingTop: 36 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  back: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 12,
  },
  profileCard: {
    backgroundColor: "#EEF2FF",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#6366F1",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  guestLogo: {
    width: 58,
    height: 58,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900",
  },
  name: {
    fontSize: 20,
    fontWeight: "900",
    color: "#0F172A",
  },
  role: {
    fontSize: 14,
    fontWeight: "700",
    color: "#475569",
    marginTop: 4,
  },
  rolePill: {
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  rolePillMember: { backgroundColor: "#DBEAFE" },
  rolePillMentor: { backgroundColor: "#D1FAE5" },
  rolePillText: { fontSize: 12, fontWeight: "800" },
  rolePillTextMember: { color: "#1D4ED8" },
  rolePillTextMentor: { color: "#047857" },
  email: {
    fontSize: 13,
    color: "#334155",
    marginTop: 6,
  },
  roleCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 20,
  },
  progressGrid: {
    flexDirection: "row",
    gap: 8,
  },
  progressMiniBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  progressMiniVal: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  progressMiniLabel: { fontSize: 11, fontWeight: "700", color: "#64748B", marginTop: 2 },
  mentorInfoText: { fontSize: 13, color: "#475569", lineHeight: 19 },
  roleActionBtn: {
    marginTop: 12,
    backgroundColor: "#2563EB",
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
  },
  roleActionBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  secondaryRoleBtn: {
    marginTop: 8,
    padding: 10,
    alignItems: "center",
  },
  secondaryRoleBtnText: { color: "#2563EB", fontWeight: "800", fontSize: 13 },
  section: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  label: { fontSize: 13, fontWeight: "700", color: "#475569" },
  value: { fontSize: 13, color: "#0F172A", fontWeight: "700" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    backgroundColor: "#EEF2FF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  chipText: { fontSize: 12, fontWeight: "700", color: "#0F172A" },
  listItem: { fontSize: 14, color: "#0F172A", marginBottom: 6 },
  emptyText: { fontSize: 13, color: "#64748B", fontStyle: "italic" },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#FEE2E2",
  },
  logoutText: { color: "#EF4444", fontWeight: "900", fontSize: 14 },
  guestAvatar: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E7FF",
    overflow: "hidden",
  },
  authActions: { flexDirection: "row", gap: 12, marginTop: 16 },
  loginBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: "#2563EB",
  },
  loginText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  signupBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: "#E5E7EB",
  },
  signupText: { color: "#0F172A", fontWeight: "800", fontSize: 14 },
  guestContinueBtn: {
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  guestContinueText: {
    color: "#0F172A",
    fontWeight: "800",
    fontSize: 14,
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 4,
    paddingTop: 4,
    backgroundColor: "#FFFFFF",
  },
});
