import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { courseQuestions } from "../utils/Constants/data";
import { useAppSelector } from "../redux/hooks";
import { requireAuthAccess } from "../utils/notificationService";
import BackButton from "../components/common/BackButton";

const courseConfig: Record<
  string,
  { color: string; bg: string; icon: keyof typeof Ionicons.glyphMap }
> = {
  html: { color: "#2563EB", bg: "#EFF6FF", icon: "code-slash-outline" },
  css: { color: "#0284C7", bg: "#E0F2FE", icon: "color-palette-outline" },
  javascript: { color: "#D97706", bg: "#FEF3C7", icon: "logo-javascript" },
  criticalThinking: { color: "#059669", bg: "#ECFDF5", icon: "bulb-outline" },
};

const availableTests = Object.entries(courseQuestions).map(
  ([key, questions]) => ({
    id: key,
    title: key.replace(/([A-Z])/g, " $1").trim(),
    totalQuestions: questions.length,
    config: courseConfig[key] ?? {
      color: "#2563EB",
      bg: "#EFF6FF",
      icon: "help-outline",
    },
  })
);

const ReflectionsCentralPage: React.FC<any> = ({ navigation }) => {
  const user = useAppSelector((state) => state.user);
  const isLoggedIn = Boolean(user?.isLoggedIn);
  const passedIds = (user?.passedTests || [])
    .filter((t) => t.percentage >= 70)
    .map((t) => t.testId);

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.topBarTitle}>Reflections</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={availableTests}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.heroCard}>
            <Text style={styles.heroEyebrow}>Timed Mastery Assessments</Text>
            <Text style={styles.heroTitle}>Measure & Verify Your Skills</Text>
            <Text style={styles.heroSub}>
              Score 70% or higher on reflection exams to earn pathway readiness and fulfill Mentor qualification criteria.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const isPassed = isLoggedIn && passedIds.includes(item.id);
          return (
            <TouchableOpacity
              activeOpacity={0.86}
              style={styles.card}
              onPress={() => {
                if (
                  !requireAuthAccess(navigation, isLoggedIn, "Reflection Tests")
                ) {
                  return;
                }
                navigation.navigate("TestScreen", { testId: item.id });
              }}
            >
              <View
                style={[styles.iconBadge, { backgroundColor: item.config.bg }]}
              >
                <Ionicons
                  name={item.config.icon}
                  size={22}
                  color={item.config.color}
                />
              </View>

              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.metaText}>
                  {item.totalQuestions} Questions · ~{Math.ceil((item.totalQuestions * 30) / 60)} min
                  {isPassed ? " · Passed" : ""}
                </Text>
              </View>

              <View style={styles.startBtn}>
                <Text style={styles.startBtnText}>
                  {!isLoggedIn ? "Sign In" : isPassed ? "Retake" : "Start"}
                </Text>
                <Ionicons name="arrow-forward" size={14} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default ReflectionsCentralPage;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", paddingTop: 36 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  topBarTitle: { fontSize: 17, fontWeight: "900", color: "#0F172A" },
  listContent: { paddingHorizontal: 16, paddingBottom: 60 },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  heroEyebrow: { fontSize: 12, fontWeight: "700", color: "#93C5FD" },
  heroTitle: {
    fontSize: 21,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 4,
  },
  heroSub: {
    fontSize: 13,
    color: "#CBD5E1",
    lineHeight: 19,
    marginTop: 6,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  iconBadge: {
    width: 46,
    height: 46,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  cardContent: { flex: 1, gap: 3 },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: "800",
    color: "#0F172A",
    textTransform: "capitalize",
  },
  metaText: { fontSize: 12, color: "#64748B", fontWeight: "600" },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 11,
    backgroundColor: "#2563EB",
  },
  startBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 12.5 },
});
