import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import newCourseArray from "../utils/Constants/newCourseArray";
import { requireAuthAccess } from "../utils/notificationService";
import BackButton from "../components/common/BackButton";
import { computePersonalizedLearningPlan } from "../utils/Constants/careerPathways";

const CoursesCentralPage: React.FC<any> = ({ navigation }) => {
  const user = useSelector((state: RootState) => state.user);
  const reduxCourses = useSelector((state: RootState) => state.courses);
  const courses =
    reduxCourses && reduxCourses.length > 0 ? reduxCourses : newCourseArray;

  const plan = useMemo(
    () => computePersonalizedLearningPlan(user, courses),
    [user, courses]
  );

  const categories = user?.isLoggedIn
    ? [
        "My Track",
        "All",
        "AI & Engineering",
        "Design & Creator",
        "Science & Strategy",
        "Cloud & Security",
      ]
    : [
        "All",
        "AI & Engineering",
        "Design & Creator",
        "Science & Strategy",
        "Cloud & Security",
      ];

  const [selectedCategory, setSelectedCategory] = useState(
    user?.isLoggedIn ? "My Track" : "All"
  );

  const isMentor = user?.isLoggedIn && user?.userType === "mentor";
  const purchasedIds = user?.purchasedCourses || [];
  const completedMap = user?.completedModules || {};

  const trackMetaByCourseId = useMemo(() => {
    const map: Record<string, { label: string; stageYear: number }> = {};
    plan.coreCourses.forEach((item) => {
      map[item.course.id] = {
        label: `Core · Year ${item.stageYear}`,
        stageYear: item.stageYear,
      };
    });
    plan.supportingCourses.forEach((item) => {
      map[item.course.id] = {
        label: `Elective · Year ${item.stageYear}`,
        stageYear: item.stageYear,
      };
    });
    return map;
  }, [plan.coreCourses, plan.supportingCourses]);

  const filteredCourses = useMemo(() => {
    if (selectedCategory === "My Track") {
      const ordered = [
        ...plan.coreCourses.map((i) => i.course),
        ...plan.supportingCourses.map((i) => i.course),
      ];
      return ordered.length > 0 ? ordered : courses;
    }
    if (selectedCategory === "All") return courses;
    return courses.filter((c: any) => {
      const text = `${c.id || ""} ${c.title} ${c.description} ${(c.pathwayTracks || []).join(" ")}`.toLowerCase();
      if (selectedCategory === "AI & Engineering") {
        return (
          text.includes("ai-prompt") ||
          text.includes("prompt") ||
          text.includes("html") ||
          text.includes("javascript") ||
          text.includes("python") ||
          text.includes("backend") ||
          text.includes("frontend")
        );
      }
      if (selectedCategory === "Design & Creator") {
        return (
          text.includes("ui/ux") ||
          text.includes("design") ||
          text.includes("graphic") ||
          text.includes("brand") ||
          text.includes("content") ||
          text.includes("video") ||
          text.includes("marketing")
        );
      }
      if (selectedCategory === "Science & Strategy") {
        return (
          text.includes("physics") ||
          text.includes("mechanics") ||
          text.includes("product management") ||
          text.includes("strategy") ||
          text.includes("data") ||
          text.includes("sql") ||
          text.includes("critical")
        );
      }
      if (selectedCategory === "Cloud & Security") {
        return (
          text.includes("cloud") ||
          text.includes("devops") ||
          text.includes("cyber") ||
          text.includes("security")
        );
      }
      return true;
    });
  }, [courses, selectedCategory, plan.coreCourses, plan.supportingCourses]);

  const CourseCard = ({ item }: { item: any }) => {
    const isPaid = typeof item.price === "number" && item.price > 0;
    const isOwned =
      !isPaid ||
      purchasedIds.includes(item.id) ||
      (item.instructorId && item.instructorId === user?.uniqueId);
    const totalMods = item.modules?.length || 0;
    const doneMods = (completedMap[item.id] || []).length;
    const pct =
      totalMods > 0 ? Math.min(100, Math.round((doneMods / totalMods) * 100)) : 0;

    return (
      <TouchableOpacity
        activeOpacity={0.88}
        style={styles.courseCard}
        onPress={() => {
          if (
            !requireAuthAccess(navigation, Boolean(user?.isLoggedIn), item.title)
          ) {
            return;
          }
          navigation.navigate("CourseDescription", { course: item });
        }}
      >
        <View
          style={[
            styles.cardTopBand,
            { backgroundColor: item.color || "#EFF6FF" },
          ]}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.courseMetaTop}>
              {user?.isLoggedIn && trackMetaByCourseId[item.id]
                ? `${trackMetaByCourseId[item.id].label} · ${item.level}`
                : item.level}
              {item.instructorName ? ` · ${item.instructorName}` : ""}
            </Text>
            <Text style={styles.priceText}>
              {isPaid
                ? isOwned
                  ? `Owned · $${item.price.toFixed(2)}`
                  : `$${item.price.toFixed(2)}`
                : "Free"}
            </Text>
          </View>
          <Text style={styles.courseTitle}>{item.title}</Text>
        </View>

        <View style={styles.cardBody}>
          <Text style={styles.courseDescription} numberOfLines={2}>
            {item.description}
          </Text>

          <Text style={styles.courseMeta}>
            {totalMods} Modules · {item.estimatedTime}
          </Text>

          {user?.isLoggedIn && doneMods > 0 ? (
            <View style={styles.progressRow}>
              <View style={styles.progressTrack}>
                <View
                  style={[styles.progressFill, { width: `${pct}%` as any }]}
                />
              </View>
              <Text style={styles.progressPct}>{pct}%</Text>
            </View>
          ) : (
            item.outcomes &&
            item.outcomes.length > 0 && (
              <Text style={styles.outcomeText} numberOfLines={1}>
                • {item.outcomes[0]}
              </Text>
            )
          )}

          <View style={styles.courseFooter}>
            <Text style={styles.courseAction}>
              {!user?.isLoggedIn
                ? "Sign In to Start"
                : doneMods > 0
                ? "Continue Course"
                : isOwned
                ? "Start Learning"
                : `Enroll · $${item.price.toFixed(2)}`}
            </Text>
            <Ionicons name="arrow-forward" size={15} color="#2563EB" />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const handleBottomAction = () => {
    if (!user?.isLoggedIn) {
      navigation.navigate("LoginScreen");
      return;
    }
    if (isMentor) {
      navigation.navigate("CreateCoursePage");
      return;
    }
    navigation.navigate("BecomeMentorScreen");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.topBarTitle}>Course Catalog</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CourseCard item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <View style={styles.heroCard}>
              <View style={styles.heroHeaderRow}>
                <Text style={styles.heroEyebrow}>
                  {user?.isLoggedIn
                    ? `CAREER TRACK · ${plan.track.name.toUpperCase()}`
                    : "KNOWLEDGE CITY ACADEMY"}
                </Text>
                {user?.isLoggedIn && (
                  <TouchableOpacity
                    style={styles.changeFieldPill}
                    onPress={() => navigation.navigate("ProfileScreen")}
                  >
                    <Text style={styles.changeFieldText}>Change Field</Text>
                  </TouchableOpacity>
                )}
              </View>
              <Text style={styles.heroTitle}>
                {selectedCategory === "My Track" && user?.isLoggedIn
                  ? `${plan.track.shortName} Structured Curriculum`
                  : `${courses.length} Structured Tech Courses`}
              </Text>
              <Text style={styles.heroSub}>
                {user?.isLoggedIn
                  ? `${plan.coreCompletionPct}% of core track modules completed · Pace: ${plan.weeklyStudyGoalHours} hrs/week`
                  : "Learn through guided lessons, video walkthroughs, hands-on practicals, and real-world challenges."}
              </Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filterScroll}
              contentContainerStyle={{ gap: 8, paddingRight: 16 }}
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.filterTab, active && styles.filterTabActive]}
                    onPress={() => setSelectedCategory(cat)}
                  >
                    <Text
                      style={[
                        styles.filterTabText,
                        active && styles.filterTabTextActive,
                      ]}
                    >
                      {cat === "My Track"
                        ? `My Track (${plan.track.shortName})`
                        : cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        }
        ListFooterComponent={
          <TouchableOpacity
            style={styles.createBtn}
            onPress={handleBottomAction}
          >
            <Text style={styles.createBtnText}>
              {!user?.isLoggedIn
                ? "Sign In to Track Progress & Enroll"
                : isMentor
                ? "+ Create & Sell Course"
                : "Become a Mentor to Create & Sell Courses"}
            </Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        }
      />
    </SafeAreaView>
  );
};

export default CoursesCentralPage;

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
  listContent: { paddingHorizontal: 16, paddingBottom: 40 },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  heroHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 4,
  },
  heroEyebrow: { fontSize: 11, fontWeight: "800", color: "#93C5FD", flex: 1 },
  changeFieldPill: {
    backgroundColor: "rgba(255,255,255,0.14)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9,
  },
  changeFieldText: { color: "#E0F2FE", fontSize: 11.5, fontWeight: "800" },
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
  filterScroll: { marginBottom: 16 },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  filterTabActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  filterTabText: { fontSize: 12.5, fontWeight: "700", color: "#475569" },
  filterTabTextActive: { color: "#FFFFFF" },
  courseCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    overflow: "hidden",
  },
  cardTopBand: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  courseMetaTop: { fontSize: 12, fontWeight: "700", color: "#334155" },
  priceText: { fontSize: 12.5, fontWeight: "900", color: "#1E3A8A" },
  courseTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  cardBody: { padding: 16, gap: 8 },
  courseDescription: { fontSize: 13.5, color: "#475569", lineHeight: 19 },
  courseMeta: { fontSize: 12, fontWeight: "700", color: "#64748B" },
  outcomeText: { fontSize: 12.5, color: "#334155" },
  progressRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  progressTrack: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#E2E8F0",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#2563EB",
    borderRadius: 999,
  },
  progressPct: { fontSize: 11.5, fontWeight: "800", color: "#2563EB" },
  courseFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  courseAction: { fontWeight: "800", color: "#2563EB", fontSize: 13.5 },
  createBtn: {
    marginTop: 8,
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  createBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
});