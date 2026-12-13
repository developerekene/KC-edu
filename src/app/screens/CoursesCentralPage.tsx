import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import newCourseArray from "../utils/Constants/newCourseArray";
import { requireAuthAccess } from "../utils/notificationService";

const CoursesCentralPage: React.FC<any> = ({ navigation }) => {
  const user = useSelector((state: RootState) => state.user);
  const reduxCourses = useSelector((state: RootState) => state.courses);
  const courses = reduxCourses && reduxCourses.length > 0 ? reduxCourses : newCourseArray;

  const isMentor = user?.isLoggedIn && user?.userType === "mentor";
  const purchasedIds = user?.purchasedCourses || [];

  const CourseCard = ({ item }: { item: any }) => {
    const isPaid = typeof item.price === "number" && item.price > 0;
    const isOwned =
      !isPaid ||
      purchasedIds.includes(item.id) ||
      (item.instructorId && item.instructorId === user?.uniqueId);

    return (
      <TouchableOpacity
        style={[styles.courseCard, { backgroundColor: item.color || "#EEF2FF" }]}
        onPress={() => {
          if (!requireAuthAccess(navigation, Boolean(user?.isLoggedIn), item.title)) {
            return;
          }
          navigation.navigate("CourseDescription", { course: item });
        }}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.courseTitle}>{item.title}</Text>
          <View style={styles.priceBadge}>
            <Text style={styles.priceBadgeText}>
              {isPaid
                ? isOwned
                  ? `Purchased · $${item.price.toFixed(2)}`
                  : `$${item.price.toFixed(2)}`
                : "Free"}
            </Text>
          </View>
        </View>

        <Text style={styles.courseLevel}>
          {item.level}
          {item.instructorName ? ` · By ${item.instructorName}` : ""}
        </Text>

        <Text style={styles.courseDescription}>{item.description}</Text>

        <View style={styles.cardMeta}>
          <Text style={styles.courseMeta}>⏱ {item.estimatedTime}</Text>
          <Text style={styles.courseMeta}>
            📚 {item.modules?.length || 0} Modules
          </Text>
        </View>

        {item.outcomes && item.outcomes.length > 0 && (
          <View style={styles.outcomes}>
            {item.outcomes.slice(0, 2).map((outcome: string, index: number) => (
              <Text key={index} style={styles.outcomeText}>
                • {outcome}
              </Text>
            ))}
          </View>
        )}

        <View style={styles.courseFooter}>
          <Text style={styles.courseAction}>
            {!user?.isLoggedIn
              ? "Sign In to Start →"
              : isOwned
              ? "Start Learning →"
              : `Enroll for $${item.price.toFixed(2)} →`}
          </Text>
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
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backArrow}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>All Courses</Text>

      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CourseCard item={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 16 }}
      />

      <TouchableOpacity style={styles.createBtn} onPress={handleBottomAction}>
        <Text style={styles.createBtnText}>
          {!user?.isLoggedIn
            ? "Sign In to Track Progress & Enroll"
            : isMentor
              ? "+ Create & Sell Course"
              : "Become a Mentor to Create & Sell Courses →"}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default CoursesCentralPage;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 36, backgroundColor: "#F8FAFC" },
  header: { fontSize: 24, fontWeight: "900", marginBottom: 16, color: "#0F172A" },
  courseCard: { padding: 16, borderRadius: 14, marginBottom: 12 },
  courseTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A", flex: 1, marginRight: 8 },
  courseLevel: { fontSize: 12, fontWeight: "700", color: "#475569", marginTop: 4 },
  courseDescription: { fontSize: 14, marginTop: 6, color: "#334155" },
  priceBadge: {
    backgroundColor: "#0F172A",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  priceBadgeText: { color: "#FFFFFF", fontSize: 11, fontWeight: "800" },
  createBtn: {
    marginTop: 12,
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  createBtnText: { color: "#fff", fontWeight: "800", fontSize: 14 },
  backButton: { marginBottom: 16 },
  backArrow: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  courseMeta: { fontSize: 12, color: "#475569" },
  outcomes: { marginTop: 8 },
  outcomeText: { fontSize: 12, color: "#0F172A" },
  courseFooter: { marginTop: 12 },
  courseAction: { fontWeight: "800", color: "#0F172A" },
});