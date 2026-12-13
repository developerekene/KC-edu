import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RootState } from "../redux/store";
import { authService } from "../redux/configration/auth.service";
import {
  getCareerTrack,
  STAGE_LABELS,
} from "../utils/Constants/careerPathways";
import { CareerStageId } from "../utils/TypesAndInterface/TypesAndInterface";
import { requireAuthAccess } from "../utils/notificationService";
import BackButton from "../components/common/BackButton";

type Props = {
  route: any;
  navigation: any;
};

const CourseDescriptionScreen: React.FC<Props> = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { course } = route.params;
  const user = useSelector((state: RootState) => state.user);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [purchasing, setPurchasing] = useState(false);

  const isPaid = typeof course.price === "number" && course.price > 0;
  const isCreator =
    Boolean(user?.isLoggedIn) &&
    Boolean(course.instructorId) &&
    course.instructorId === user.uniqueId;
  const isPurchased =
    !isPaid ||
    isCreator ||
    (user?.purchasedCourses || []).includes(course.id);

  const handlePrimaryPress = () => {
    if (
      !requireAuthAccess(
        navigation,
        Boolean(user?.isLoggedIn),
        `the "${course.title}" course`
      )
    ) {
      return;
    }

    if (isPurchased) {
      navigation.navigate("CoursePlayerScreen", { course });
      return;
    }

    setShowCheckoutModal(true);
  };

  const handleConfirmPurchase = async () => {
    setPurchasing(true);
    const ok = await authService.purchaseCourse(course);
    setPurchasing(false);
    if (ok) {
      setShowCheckoutModal(false);
      navigation.navigate("CoursePlayerScreen", { course });
    }
  };

  return (
    <View style={styles.wrapper}>
      {/* DARK NAVY HERO HEADER MATCHING HOME DESIGN */}
      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top, 20) + 28 },
        ]}
      >
        <View style={styles.headerTopRow}>
          <BackButton variant="dark" onPress={() => navigation.goBack()} />
          <Text style={styles.headerMetaText}>
            {course.level} · {isPaid ? `$${course.price.toFixed(2)}` : "Free"}
          </Text>
        </View>

        <Text style={styles.title}>{course.title}</Text>

        {course.instructorName ? (
          <Text style={styles.instructorText}>
            Instructor: {course.instructorName}
          </Text>
        ) : null}

        <Text style={styles.description}>{course.description}</Text>

        <View style={styles.heroStatsRow}>
          <View style={styles.heroStatItem}>
            <Text style={styles.heroStatVal}>{course.modules.length}</Text>
            <Text style={styles.heroStatLabel}>Modules</Text>
          </View>
          <View style={styles.heroStatDivider} />
          <View style={styles.heroStatItem}>
            <Text style={styles.heroStatVal}>{course.estimatedTime}</Text>
            <Text style={styles.heroStatLabel}>Duration</Text>
          </View>
          <View style={styles.heroStatDivider} />
          <View style={styles.heroStatItem}>
            <Text style={styles.heroStatVal}>{course.level}</Text>
            <Text style={styles.heroStatLabel}>Level</Text>
          </View>
        </View>
      </View>

      {/* SCROLLABLE CONTENT */}
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* OVERVIEW CARD */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Course Overview</Text>
          <Text style={styles.text}>{course.intro}</Text>
        </View>

        {/* PATHWAY FIT CARD */}
        {(course.careerTrack ||
          course.targetCareerStage ||
          course.skillsTaught?.length) && (
          <View style={styles.pathwayFitCard}>
            <Text style={styles.pathwayFitLabel}>Career Pathway Alignment</Text>
            <Text style={styles.pathwayFitTitle}>
              {course.careerTrack
                ? getCareerTrack(course.careerTrack).name
                : "Career Track"}
              {course.targetCareerStage
                ? ` · ${STAGE_LABELS[course.targetCareerStage as CareerStageId] || course.targetCareerStage}`
                : ""}
            </Text>
            {course.skillsTaught?.length > 0 && (
              <Text style={styles.skillsText}>
                Skills: {course.skillsTaught.join(" · ")}
              </Text>
            )}
            <TouchableOpacity
              style={styles.pathwayLinkRow}
              onPress={() => {
                if (
                  !requireAuthAccess(
                    navigation,
                    Boolean(user?.isLoggedIn),
                    "your Career Pathway"
                  )
                ) {
                  return;
                }
                navigation.navigate("PathwayScreen", {
                  stageId: course.targetCareerStage || "year-1",
                });
              }}
            >
              <Text style={styles.viewPathwayLink}>
                View on 3-Year Career Pathway
              </Text>
              <Ionicons name="arrow-forward" size={14} color="#2563EB" />
            </TouchableOpacity>
          </View>
        )}

        {/* OUTCOMES CARD */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>What You’ll Learn</Text>
          {course.outcomes.map((item: string, index: number) => (
            <View key={index} style={styles.outcomeRow}>
              <Ionicons
                name="checkmark-circle"
                size={17}
                color="#2563EB"
                style={{ marginTop: 2 }}
              />
              <Text style={styles.listItem}>{item}</Text>
            </View>
          ))}
        </View>

        {/* SYLLABUS / MODULES */}
        <Text style={styles.standaloneHeading}>
          Course Curriculum ({course.modules.length} Modules)
        </Text>
        {course.modules.map((module: any, idx: number) => (
          <View key={module.id} style={styles.moduleCard}>
            <View style={styles.moduleIndexBox}>
              <Text style={styles.moduleIndexText}>{idx + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.moduleTitle}>{module.title}</Text>
              <Text style={styles.moduleSummary}>{module.summary}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* FIXED BOTTOM CTA */}
      <View
        style={[
          styles.bottomCTA,
          { paddingBottom: Math.max(insets.bottom, 18) },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.primaryButton}
          onPress={handlePrimaryPress}
        >
          <Text style={styles.primaryButtonText}>
            {!user?.isLoggedIn
              ? isPaid
                ? `Sign In to Enroll · $${course.price.toFixed(2)}`
                : "Sign In to Start Course"
              : isPurchased
              ? "Start Course"
              : `Buy & Enroll · $${course.price.toFixed(2)}`}
          </Text>
          <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* COURSE PURCHASE MODAL */}
      <Modal
        animationType="slide"
        transparent
        visible={showCheckoutModal}
        onRequestClose={() => setShowCheckoutModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowCheckoutModal(false)}
        />
        <View style={styles.modalSheet}>
          <Text style={styles.modalTitle}>Confirm Course Enrollment</Text>
          <Text style={styles.modalCourse}>{course.title}</Text>
          <Text style={styles.modalMeta}>
            Instructor: {course.instructorName || "Knowledge City Mentor"} ·{" "}
            {course.modules.length} Modules
          </Text>
          <View style={styles.modalPriceRow}>
            <Text style={styles.modalPriceLabel}>Total</Text>
            <Text style={styles.modalPriceVal}>
              ${(course.price || 0).toFixed(2)}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, purchasing && { opacity: 0.7 }]}
            disabled={purchasing}
            onPress={handleConfirmPurchase}
          >
            <Text style={styles.primaryButtonText}>
              {purchasing ? "Completing Enrollment..." : "Complete Purchase"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => setShowCheckoutModal(false)}
          >
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default CourseDescriptionScreen;

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#F8FAFC" },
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
    marginBottom: 16,
  },
  headerMetaText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#93C5FD",
  },
  title: { fontSize: 25, fontWeight: "900", color: "#FFFFFF" },
  instructorText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#93C5FD",
    marginTop: 4,
  },
  description: {
    fontSize: 14,
    color: "#CBD5E1",
    lineHeight: 20,
    marginTop: 8,
  },
  heroStatsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "rgba(148, 163, 184, 0.22)",
  },
  heroStatItem: { flex: 1 },
  heroStatVal: { fontSize: 15, fontWeight: "900", color: "#FFFFFF" },
  heroStatLabel: { fontSize: 11, color: "#94A3B8", marginTop: 2 },
  heroStatDivider: {
    width: 1,
    height: 24,
    backgroundColor: "rgba(148, 163, 184, 0.24)",
    marginHorizontal: 10,
  },
  container: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 120 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 8,
  },
  standaloneHeading: {
    fontSize: 17,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 4,
    marginBottom: 12,
  },
  text: { fontSize: 14, color: "#475569", lineHeight: 21 },
  pathwayFitCard: {
    backgroundColor: "#EFF6FF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  pathwayFitLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2563EB",
  },
  pathwayFitTitle: {
    fontSize: 15.5,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 4,
  },
  skillsText: {
    fontSize: 12.5,
    color: "#334155",
    lineHeight: 18,
    marginTop: 6,
  },
  pathwayLinkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
  },
  viewPathwayLink: {
    fontSize: 13,
    fontWeight: "800",
    color: "#2563EB",
  },
  outcomeRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 8,
  },
  listItem: { flex: 1, fontSize: 14, color: "#334155", lineHeight: 20 },
  moduleCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  moduleIndexBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  moduleIndexText: { fontSize: 13, fontWeight: "900", color: "#2563EB" },
  moduleTitle: { fontWeight: "800", fontSize: 15, color: "#0F172A" },
  moduleSummary: { fontSize: 13, color: "#64748B", marginTop: 3, lineHeight: 18 },
  bottomCTA: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 14,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  primaryButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryButtonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 15.5 },
  secondaryButton: { padding: 12, alignItems: "center", marginTop: 4 },
  secondaryButtonText: { color: "#2563EB", fontWeight: "700", fontSize: 14 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(15, 23, 42, 0.5)" },
  modalSheet: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  modalTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  modalCourse: {
    fontSize: 16,
    fontWeight: "800",
    color: "#2563EB",
    marginTop: 8,
  },
  modalMeta: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
    marginBottom: 16,
  },
  modalPriceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F8FAFC",
    padding: 14,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  modalPriceLabel: { fontSize: 14, fontWeight: "700", color: "#334155" },
  modalPriceVal: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
});
