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
    if (!requireAuthAccess(navigation, Boolean(user?.isLoggedIn), `the "${course.title}" course`)) {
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
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{course.title}</Text>

        <View style={styles.badgeRow}>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>{course.level}</Text>
          </View>
          <View style={styles.priceBadge}>
            <Text style={styles.priceText}>
              {isPaid ? `$${course.price.toFixed(2)}` : "Free"}
            </Text>
          </View>
        </View>

        {course.instructorName ? (
          <Text style={styles.instructorText}>
            Instructor: {course.instructorName}
          </Text>
        ) : null}

        <Text style={styles.description}>{course.description}</Text>
      </View>

      {/* SCROLLABLE CONTENT */}
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Overview</Text>
          <Text style={styles.text}>{course.intro}</Text>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaBox}>
            <Text style={styles.metaLabel}>Estimated Time</Text>
            <Text style={styles.metaValue}>{course.estimatedTime}</Text>
          </View>

          <View style={styles.metaBox}>
            <Text style={styles.metaLabel}>Modules</Text>
            <Text style={styles.metaValue}>{course.modules.length}</Text>
          </View>
        </View>

        {(course.careerTrack || course.targetCareerStage || course.skillsTaught?.length) && (
          <View style={styles.pathwayFitCard}>
            <Text style={styles.pathwayFitLabel}>CAREER PATHWAY FIT</Text>
            <Text style={styles.pathwayFitTitle}>
              {course.careerTrack
                ? getCareerTrack(course.careerTrack).name
                : "Career Track"}
              {course.targetCareerStage
                ? ` · ${STAGE_LABELS[course.targetCareerStage as CareerStageId] || course.targetCareerStage}`
                : ""}
            </Text>
            {course.skillsTaught?.length > 0 && (
              <View style={styles.skillTagRow}>
                {course.skillsTaught.map((sk: string, idx: number) => (
                  <View key={idx} style={styles.skillTag}>
                    <Text style={styles.skillTagText}>{sk}</Text>
                  </View>
                ))}
              </View>
            )}
            <TouchableOpacity
              onPress={() => {
                if (!requireAuthAccess(navigation, Boolean(user?.isLoggedIn), "your Career Pathway")) {
                  return;
                }
                navigation.navigate("PathwayScreen", {
                  stageId: course.targetCareerStage || "year-1",
                });
              }}
            >
              <Text style={styles.viewPathwayLink}>
                View on 3-Year Career Pathway →
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What You’ll Learn</Text>
          {course.outcomes.map((item: string, index: number) => (
            <Text key={index} style={styles.listItem}>
              • {item}
            </Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Modules</Text>
          {course.modules.map((module: any) => (
            <View key={module.id} style={styles.moduleCard}>
              <Text style={styles.moduleTitle}>{module.title}</Text>
              <Text style={styles.moduleSummary}>{module.summary}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* FIXED BOTTOM CTA */}
      <View style={styles.bottomCTA}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handlePrimaryPress}
        >
          <Text style={styles.primaryButtonText}>
            {!user?.isLoggedIn
              ? isPaid
                ? `Sign In to Enroll — $${course.price.toFixed(2)}`
                : "Sign In to Start Course"
              : isPurchased
              ? "Start Course"
              : `Buy & Enroll — $${course.price.toFixed(2)}`}
          </Text>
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
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    padding: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingTop: 60,
  },
  title: { fontSize: 28, fontWeight: "700", color: "#0F172A" },
  badgeRow: { flexDirection: "row", gap: 8, marginVertical: 10 },
  levelBadge: {
    backgroundColor: "#111827",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  levelText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  priceBadge: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  priceText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  instructorText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1E293B",
    marginTop: 2,
  },
  description: { fontSize: 16, color: "#334155", marginTop: 8 },
  section: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: "700", marginBottom: 10 },
  text: { fontSize: 15, color: "#475569", lineHeight: 22 },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
  },
  metaBox: { alignItems: "center" },
  metaLabel: { fontSize: 13, color: "#64748B" },
  metaValue: { fontSize: 16, fontWeight: "700" },
  listItem: { fontSize: 15, marginBottom: 6, color: "#334155" },
  moduleCard: {
    backgroundColor: "#F8FAFC",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  moduleTitle: { fontWeight: "700", fontSize: 16 },
  moduleSummary: { fontSize: 14, color: "#64748B", marginTop: 4 },
  primaryButton: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  primaryButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  secondaryButton: { padding: 10, alignItems: "center" },
  secondaryButtonText: { color: "#2563EB", fontWeight: "600" },
  wrapper: { flex: 1, backgroundColor: "#fff" },
  backButton: { marginBottom: 16 },
  backArrow: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  bottomCTA: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)" },
  modalSheet: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  modalTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  modalCourse: { fontSize: 16, fontWeight: "800", color: "#2563EB", marginTop: 8 },
  modalMeta: { fontSize: 13, color: "#475569", marginTop: 4, marginBottom: 16 },
  modalPriceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F8FAFC",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  modalPriceLabel: { fontSize: 14, fontWeight: "700", color: "#334155" },
  modalPriceVal: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  pathwayFitCard: {
    backgroundColor: "#EFF6FF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  pathwayFitLabel: {
    fontSize: 10,
    fontWeight: "900",
    color: "#2563EB",
    letterSpacing: 0.6,
  },
  pathwayFitTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 4,
  },
  skillTagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 10,
  },
  skillTag: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  skillTagText: { fontSize: 11, fontWeight: "700", color: "#1E293B" },
  viewPathwayLink: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: "800",
    color: "#1D4ED8",
  },
});
