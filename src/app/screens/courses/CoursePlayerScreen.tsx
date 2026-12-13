import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useSelector } from "react-redux";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RootState } from "../../redux/store";
import { requireAuthAccess } from "../../utils/notificationService";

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
            paddingTop: Math.max(insets.top, 20) + 36,
            paddingHorizontal: 24,
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
      >
        <Text style={{ fontSize: 22, fontWeight: "900", color: "#0F172A", marginBottom: 8 }}>
          Sign In Required
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "#64748B",
            textAlign: "center",
            lineHeight: 20,
            marginBottom: 20,
          }}
        >
          Please sign in to take courses, watch lessons, and track your learning progress.
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: "#2563EB",
            paddingHorizontal: 22,
            paddingVertical: 13,
            borderRadius: 12,
          }}
          onPress={() => requireAuthAccess(navigation, false, "courses")}
        >
          <Text style={{ color: "#FFFFFF", fontWeight: "800", fontSize: 15 }}>
            Sign In to Start Course
          </Text>
        </TouchableOpacity>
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
      {/* HEADER */}
      <View
        style={[
          styles.header,
          {
            backgroundColor: course.color || "#EEF2FF",
            paddingTop: Math.max(insets.top, 20) + 36,
          },
        ]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.courseTitle}>{course.title}</Text>
        <Text style={styles.courseSubtitle}>
          {course.level} · {totalModules} Modules
        </Text>

        {/* PROGRESS */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${pct}%` as any }]} />
          </View>
          <Text style={styles.progressText}>
            {pct}% Complete ({completedModules.length}/{totalModules} Modules)
          </Text>
        </View>
      </View>

      {/* MODULE LIST */}
      <FlatList
        data={course.modules}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item, index }) => {
          const isDone = completedModules.includes(item.id);
          return (
            <TouchableOpacity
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
                <Text style={styles.moduleIndexText}>
                  {isDone ? "✓" : index + 1}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.moduleTitle}>{item.title}</Text>
                <Text style={styles.moduleSummary}>{item.summary}</Text>
              </View>

              <Text style={styles.moduleArrow}>›</Text>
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
    padding: 24,
    paddingTop: 60,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0F172A",
    marginBottom: 12,
  },
  courseTitle: { fontSize: 26, fontWeight: "800", color: "#0F172A" },
  courseSubtitle: { fontSize: 14, color: "#334155", marginTop: 4 },
  progressContainer: { marginTop: 16 },
  progressBar: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#2563EB" },
  progressText: { fontSize: 12, marginTop: 6, color: "#475569", fontWeight: "700" },
  listContent: { padding: 20 },
  moduleCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  moduleCardDone: {
    backgroundColor: "#F0FDF4",
    borderColor: "#BBF7D0",
  },
  moduleIndex: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  moduleIndexText: { color: "#fff", fontWeight: "700" },
  moduleTitle: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  moduleSummary: { fontSize: 13, color: "#64748B", marginTop: 4 },
  moduleArrow: {
    fontSize: 22,
    fontWeight: "700",
    color: "#94A3B8",
    marginLeft: 8,
  },
});
