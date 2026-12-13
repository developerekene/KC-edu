import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RootState } from "../../redux/store";
import { requireAuthAccess } from "../../utils/notificationService";
import BackButton from "../../components/common/BackButton";

type Props = {
  route: any;
  navigation: any;
};

const CoursePlayerScreen: React.FC<Props> = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { course } = route.params;
  const user = useSelector((state: RootState) => state.user);

  if (!user?.isLoggedIn) {
    return (
      <View
        style={[
          styles.container,
          {
            paddingTop: Math.max(insets.top, 20) + 28,
            paddingHorizontal: 20,
          },
        ]}
      >
        <BackButton onPress={() => navigation.goBack()} />
        <View style={styles.authGateCard}>
          <View style={styles.authIconCircle}>
            <Ionicons name="lock-closed-outline" size={28} color="#2563EB" />
          </View>
          <Text style={styles.authTitle}>Sign In Required</Text>
          <Text style={styles.authDesc}>
            Please sign in to take courses, watch lessons, and track your learning progress.
          </Text>
          <TouchableOpacity
            style={styles.authBtn}
            onPress={() => requireAuthAccess(navigation, false, "courses")}
          >
            <Text style={styles.authBtnText}>Sign In to Start Course</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const completedModules = user?.completedModules?.[course.id] || [];
  const totalModules = course.modules?.length || 0;
  const pct =
    totalModules > 0
      ? Math.min(100, Math.round((completedModules.length / totalModules) * 100))
      : 0;

  return (
    <View style={styles.container}>
      {/* DARK NAVY HERO HEADER */}
      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top, 20) + 28 },
        ]}
      >
        <View style={styles.headerTopRow}>
          <BackButton variant="dark" onPress={() => navigation.goBack()} />
          <Text style={styles.headerMeta}>
            {course.level} · {totalModules} Modules
          </Text>
        </View>

        <Text style={styles.courseTitle}>{course.title}</Text>

        {/* PROGRESS */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${pct}%` as any }]} />
          </View>
          <Text style={styles.progressText}>
            {pct}% Complete · {completedModules.length} of {totalModules} Modules
          </Text>
        </View>
      </View>

      {/* MODULE LIST */}
      <FlatList
        data={course.modules}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const isDone = completedModules.includes(item.id);
          return (
            <TouchableOpacity
              activeOpacity={0.86}
              style={[styles.moduleCard, isDone && styles.moduleCardDone]}
              onPress={() =>
                navigation.navigate("ModuleOverviewScreen", {
                  module: item,
                  course,
                })
              }
            >
              <View
                style={[
                  styles.moduleIndex,
                  isDone && { backgroundColor: "#16A34A" },
                ]}
              >
                {isDone ? (
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                ) : (
                  <Text style={styles.moduleIndexText}>{index + 1}</Text>
                )}
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.moduleTitle}>{item.title}</Text>
                <Text style={styles.moduleSummary}>{item.summary}</Text>
              </View>

              <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default CoursePlayerScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: {
    backgroundColor: "#0F172A",
    paddingHorizontal: 20,
    paddingBottom: 22,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  headerMeta: { fontSize: 12.5, fontWeight: "700", color: "#93C5FD" },
  courseTitle: { fontSize: 24, fontWeight: "900", color: "#FFFFFF" },
  progressContainer: { marginTop: 16 },
  progressBar: {
    height: 8,
    backgroundColor: "rgba(148, 163, 184, 0.28)",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#60A5FA", borderRadius: 999 },
  progressText: {
    fontSize: 12,
    marginTop: 8,
    color: "#CBD5E1",
    fontWeight: "700",
  },
  listContent: { padding: 16, paddingBottom: 40 },
  moduleCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  moduleCardDone: {
    backgroundColor: "#F0FDF4",
    borderColor: "#BBF7D0",
  },
  moduleIndex: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  moduleIndexText: { color: "#FFFFFF", fontWeight: "900", fontSize: 14 },
  moduleTitle: { fontSize: 15.5, fontWeight: "800", color: "#0F172A" },
  moduleSummary: { fontSize: 13, color: "#64748B", marginTop: 3, lineHeight: 18 },
  authGateCard: {
    marginTop: 40,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  authIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  authTitle: { fontSize: 20, fontWeight: "900", color: "#0F172A", marginBottom: 8 },
  authDesc: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },
  authBtn: {
    width: "100%",
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  authBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 15 },
});
