import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { computePathwayProgress } from "../utils/Constants/careerPathways";

const CityMapPage: React.FC<any> = ({ navigation }) => {
  const user = useSelector((state: RootState) => state.user);
  const allCourses = useSelector((state: RootState) => state.courses);
  const pathway = computePathwayProgress(user, allCourses);
  const isMentor = Boolean(user?.isLoggedIn && user?.userType === "mentor");

  if (!user?.isLoggedIn) {
    return (
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backArrow}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.header}>Career Map</Text>
          <View style={{ width: 54 }} />
        </View>
        <View style={{ marginTop: 40, backgroundColor: "#FFFFFF", borderRadius: 16, padding: 24, alignItems: "center", borderWidth: 1, borderColor: "#E2E8F0" }}>
          <Ionicons name="lock-closed-outline" size={28} color="#2563EB" />
          <Text style={{ fontSize: 17, fontWeight: "800", color: "#0F172A", marginTop: 10 }}>
            Sign In to View Career Map
          </Text>
          <Text style={{ fontSize: 13, color: "#64748B", textAlign: "center", marginTop: 6, marginBottom: 16 }}>
            Log in to track your personalized career districts and milestones.
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "#2563EB", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 }}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 13 }}>Sign In →</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.header}>Career Map</Text>
        <TouchableOpacity onPress={() => navigation.navigate("PathwayScreen")}>
          <Text style={styles.pathwayLink}>Roadmap</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 80 }}
      >
        {/* SUMMARY BANNER */}
        <View style={styles.banner}>
          <Text style={styles.bannerEyebrow}>
            {pathway.track.name.toUpperCase()} · {pathway.profile.targetYears}
            -YEAR JOURNEY
          </Text>
          <Text style={styles.bannerTitle}>
            {pathway.profile.currentRoleTitle} →{" "}
            {pathway.profile.targetRoleTitle}
          </Text>
          <Text style={styles.bannerSub}>
            Move through each district of Knowledge City to reach Intermediate
            mastery and unlock Grand Mentor Summit.
          </Text>
        </View>

        {/* INTERACTIVE VERTICAL CITY DISTRICTS */}
        {pathway.stages.map((stage, index) => {
          const isActive = stage.status === "active" && !isMentor;
          const isCompleted = stage.status === "completed";

          return (
            <View key={stage.stageId}>
              <TouchableOpacity
                style={[
                  styles.districtCard,
                  { backgroundColor: stage.softBg },
                  isActive && {
                    borderColor: stage.accentColor,
                    borderWidth: 2,
                  },
                ]}
                onPress={() =>
                  navigation.navigate("PathwayScreen", {
                    stageId: stage.stageId,
                  })
                }
              >
                <View style={styles.districtTop}>
                  <View
                    style={[
                      styles.iconCircle,
                      { backgroundColor: stage.accentColor },
                    ]}
                  >
                    <Ionicons
                      name={stage.districtIcon as any}
                      size={20}
                      color="#FFFFFF"
                    />
                  </View>

                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <View style={styles.badgeLine}>
                      <Text
                        style={[
                          styles.yearTag,
                          { color: stage.accentColor },
                        ]}
                      >
                        YEAR {stage.yearNumber} · {stage.districtName}
                      </Text>
                      {isActive && (
                        <View style={styles.youAreHereBadge}>
                          <Text style={styles.youAreHereText}>
                            YOU ARE HERE
                          </Text>
                        </View>
                      )}
                      {isCompleted && (
                        <Ionicons
                          name="checkmark-circle"
                          size={18}
                          color="#16A34A"
                        />
                      )}
                    </View>
                    <Text style={styles.districtTitle}>{stage.title}</Text>
                    <Text style={styles.districtTransition}>
                      {stage.transitionLabel}
                    </Text>
                  </View>
                </View>

                <View style={styles.districtProgressRow}>
                  <View style={styles.progressBarBg}>
                    <View
                      style={[
                        styles.progressBarFill,
                        {
                          width: `${stage.progressPct}%` as any,
                          backgroundColor: stage.accentColor,
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.progressPctText}>
                    {stage.completedCount}/{stage.totalCount}
                  </Text>
                </View>

                <View style={styles.districtFooter}>
                  <Text style={styles.coursesCountText}>
                    📚 {stage.matchedCourses.length} Mapped Course(s)
                  </Text>
                  <Text
                    style={[
                      styles.enterDistrictText,
                      { color: stage.accentColor },
                    ]}
                  >
                    Enter District →
                  </Text>
                </View>
              </TouchableOpacity>

              {/* ROAD CONNECTOR */}
              {index < pathway.stages.length && (
                <View style={styles.roadConnector}>
                  <View style={styles.roadLine} />
                </View>
              )}
            </View>
          );
        })}

        {/* DISTRICT 4: GRAND MENTOR SUMMIT */}
        <TouchableOpacity
          style={[
            styles.summitCard,
            isMentor && { borderColor: "#10B981", borderWidth: 2 },
          ]}
          onPress={() => navigation.navigate("BecomeMentorScreen")}
        >
          <View style={styles.districtTop}>
            <View style={[styles.iconCircle, { backgroundColor: "#F59E0B" }]}>
              <Ionicons name="trophy-outline" size={20} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={styles.badgeLine}>
                <Text style={styles.summitTag}>SUMMIT · MENTOR HUB</Text>
                {isMentor && (
                  <View
                    style={[
                      styles.youAreHereBadge,
                      { backgroundColor: "#059669" },
                    ]}
                  >
                    <Text style={styles.youAreHereText}>UNLOCKED</Text>
                  </View>
                )}
              </View>
              <Text style={styles.summitTitle}>Grand Mentor Summit</Text>
              <Text style={styles.summitDesc}>
                Publish courses mapped to career pathways, mentor rising
                professionals, and earn revenue on Knowledge City.
              </Text>
            </View>
          </View>
          <Text style={styles.summitAction}>
            {isMentor ? "Open Mentor Studio →" : "View Mentor Qualification →"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CityMapPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 36,
    backgroundColor: "#F8FAFC",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  backArrow: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  header: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  pathwayLink: { fontSize: 13, fontWeight: "800", color: "#2563EB" },
  banner: {
    backgroundColor: "#0F172A",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  bannerEyebrow: {
    fontSize: 10,
    fontWeight: "900",
    color: "#93C5FD",
    letterSpacing: 0.7,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 4,
  },
  bannerSub: {
    fontSize: 13,
    color: "#CBD5E1",
    marginTop: 6,
    lineHeight: 19,
  },
  districtCard: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  districtTop: { flexDirection: "row", alignItems: "flex-start" },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeLine: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  },
  yearTag: { fontSize: 11, fontWeight: "900" },
  youAreHereBadge: {
    backgroundColor: "#1E293B",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  youAreHereText: { color: "#FFFFFF", fontSize: 9, fontWeight: "900" },
  districtTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 3,
  },
  districtTransition: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
    marginTop: 2,
  },
  districtProgressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 12,
  },
  progressBarBg: {
    flex: 1,
    height: 7,
    backgroundColor: "#CBD5E1",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressBarFill: { height: "100%", borderRadius: 999 },
  progressPctText: { fontSize: 12, fontWeight: "800", color: "#0F172A" },
  districtFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  coursesCountText: { fontSize: 12, fontWeight: "700", color: "#475569" },
  enterDistrictText: { fontSize: 12, fontWeight: "900" },
  roadConnector: { alignItems: "center", height: 22, justifyContent: "center" },
  roadLine: {
    width: 3,
    height: "100%",
    backgroundColor: "#CBD5E1",
    borderRadius: 2,
  },
  summitCard: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#334155",
  },
  summitTag: { fontSize: 11, fontWeight: "900", color: "#FCD34D" },
  summitTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 3,
  },
  summitDesc: {
    fontSize: 13,
    color: "#CBD5E1",
    marginTop: 4,
    lineHeight: 19,
  },
  summitAction: {
    fontSize: 13,
    fontWeight: "900",
    color: "#93C5FD",
    marginTop: 12,
  },
});