import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import {
  CAREER_LEVELS,
  CAREER_TRACKS,
  computePathwayProgress,
  EvaluatedMilestone,
  getCareerTrack,
} from "../utils/Constants/careerPathways";
import {
  CareerLevel,
  CareerStageId,
  CareerTrackId,
} from "../utils/TypesAndInterface/TypesAndInterface";
import { authService } from "../redux/configration/auth.service";

const PathwayScreen: React.FC<any> = ({ navigation, route }) => {
  const user = useSelector((state: RootState) => state.user);
  const allCourses = useSelector((state: RootState) => state.courses);

  const pathway = computePathwayProgress(user, allCourses);
  const initialStageParam: CareerStageId | undefined = route?.params?.stageId;

  const [selectedStageId, setSelectedStageId] = useState<CareerStageId>(
    initialStageParam || pathway.activeStage?.stageId || "year-1"
  );

  useEffect(() => {
    if (route?.params?.stageId) {
      setSelectedStageId(route.params.stageId);
    }
  }, [route?.params?.stageId]);

  // Configure Pathway Goal Modal
  const [configVisible, setConfigVisible] = useState(false);
  const [trackId, setTrackId] = useState<CareerTrackId>(pathway.profile.trackId);
  const [currentRoleTitle, setCurrentRoleTitle] = useState(
    pathway.profile.currentRoleTitle
  );
  const [currentLevel, setCurrentLevel] = useState<CareerLevel>(
    pathway.profile.currentLevel
  );
  const [targetRoleTitle, setTargetRoleTitle] = useState(
    pathway.profile.targetRoleTitle
  );
  const [targetLevel, setTargetLevel] = useState<CareerLevel>(
    pathway.profile.targetLevel
  );
  const [targetYears, setTargetYears] = useState<1 | 2 | 3>(
    pathway.profile.targetYears
  );
  const [positioningStatement, setPositioningStatement] = useState(
    pathway.profile.positioningStatement || ""
  );

  const activeStageView =
    pathway.stages.find((s) => s.stageId === selectedStageId) ||
    pathway.stages[0];

  const openConfigModal = () => {
    setTrackId(pathway.profile.trackId);
    setCurrentRoleTitle(pathway.profile.currentRoleTitle);
    setCurrentLevel(pathway.profile.currentLevel);
    setTargetRoleTitle(pathway.profile.targetRoleTitle);
    setTargetLevel(pathway.profile.targetLevel);
    setTargetYears(pathway.profile.targetYears);
    setPositioningStatement(pathway.profile.positioningStatement || "");
    setConfigVisible(true);
  };

  const handleTrackPick = (nextTrackId: CareerTrackId) => {
    setTrackId(nextTrackId);
    const t = getCareerTrack(nextTrackId);
    setCurrentRoleTitle(t.defaultCurrentRole);
    setCurrentLevel(t.defaultCurrentLevel);
    setTargetRoleTitle(t.defaultTargetRole);
    setTargetLevel(t.defaultTargetLevel);
  };

  const handleSaveConfig = async () => {
    const res = await authService.saveCareerProfile({
      trackId,
      currentRoleTitle:
        currentRoleTitle.trim() || getCareerTrack(trackId).defaultCurrentRole,
      currentLevel,
      targetRoleTitle:
        targetRoleTitle.trim() || getCareerTrack(trackId).defaultTargetRole,
      targetLevel,
      targetYears,
      positioningStatement: positioningStatement.trim(),
      completedPathwayMilestones:
        pathway.profile.completedPathwayMilestones || [],
    });
    if (res.success) {
      setConfigVisible(false);
    }
  };

  const handleMilestoneAction = (m: EvaluatedMilestone) => {
    if (m.kind === "course" && m.linkedCourseId) {
      const targetCourse = allCourses.find((c) => c.id === m.linkedCourseId);
      if (targetCourse) {
        navigation.navigate("CourseDescription", { course: targetCourse });
      } else {
        navigation.navigate("CoursesCentralPage");
      }
      return;
    }

    if (m.kind === "test" && m.linkedTestId) {
      navigation.navigate("TestScreen", { testId: m.linkedTestId });
      return;
    }

    if (m.kind === "challenge") {
      navigation.navigate("ChallengeCentralPage");
      return;
    }

    if (m.kind === "work-log") {
      navigation.navigate("ProfileScreen");
      return;
    }

    if (m.kind === "kyc") {
      navigation.navigate("BecomeMentorScreen");
      return;
    }

    // Positioning / on-the-job milestone: toggle completion
    authService.toggleCareerMilestone(m.id);
  };

  const getMilestoneCta = (m: EvaluatedMilestone) => {
    if (m.kind === "course") return m.completed ? "Review Course →" : "Start Course →";
    if (m.kind === "test") return m.completed ? "Retake Test →" : "Take Test →";
    if (m.kind === "challenge")
      return m.completed ? "Open Challenges →" : "Solve Challenge →";
    if (m.kind === "work-log")
      return m.completed ? "Update Experience →" : "Log Work Experience →";
    if (m.kind === "kyc")
      return m.completed ? "View Mentor Hub →" : "Verify KYC →";
    return m.completed ? "Marked Completed ✓" : "Mark Milestone Complete";
  };

  if (!user?.isLoggedIn) {
    return (
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Career Pathway</Text>
          <View style={{ width: 22 }} />
        </View>
        <View style={{ margin: 20, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 24, alignItems: "center", borderWidth: 1, borderColor: "#E2E8F0" }}>
          <Ionicons name="lock-closed-outline" size={30} color="#2563EB" />
          <Text style={{ fontSize: 17, fontWeight: "800", color: "#0F172A", marginTop: 10 }}>
            Sign In to Track Your Career Pathway
          </Text>
          <Text style={{ fontSize: 13, color: "#64748B", textAlign: "center", marginTop: 6, marginBottom: 16, lineHeight: 19 }}>
            Sign in to customize your 3-year roadmap, check off milestones, and unlock Mentor readiness.
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "#2563EB", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 11 }}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 13.5 }}>Sign In / Sign Up →</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Career Pathway</Text>
        <TouchableOpacity onPress={() => navigation.navigate("CityMapPage")}>
          <Ionicons name="map-outline" size={22} color="#2563EB" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 90 }}
        showsVerticalScrollIndicator={false}
      >
        {/* CAREER POSITIONING HERO */}
        <View style={[styles.heroCard, { backgroundColor: pathway.track.softBg }]}>
          <View style={styles.heroTopRow}>
            <View
              style={[
                styles.rankPill,
                { backgroundColor: pathway.rank.bg },
              ]}
            >
              <Text style={[styles.rankPillText, { color: pathway.rank.color }]}>
                {pathway.rank.title.toUpperCase()}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.customizeBtn}
              onPress={openConfigModal}
            >
              <Ionicons name="options-outline" size={14} color="#1D4ED8" />
              <Text style={styles.customizeBtnText}>Customize Goal</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.heroTrack}>{pathway.track.name}</Text>
          <Text style={styles.heroJourney}>
            {pathway.profile.currentRoleTitle} →{" "}
            {pathway.profile.targetRoleTitle}
          </Text>
          <Text style={styles.heroSub}>
            Structured {pathway.profile.targetYears}-year roadmap combining
            courses, verified tests, simulations, work experience, and Mentor
            positioning.
          </Text>

          {/* READINESS BAR */}
          <View style={styles.readinessWrap}>
            <View style={styles.readinessHeader}>
              <Text style={styles.readinessTitle}>
                Overall Career Readiness
              </Text>
              <Text style={styles.readinessPct}>{pathway.readinessPct}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${pathway.readinessPct}%` as any,
                    backgroundColor: pathway.track.accentColor,
                  },
                ]}
              />
            </View>
            <Text style={styles.readinessMeta}>
              {pathway.completedMilestones} of {pathway.totalMilestones}{" "}
              milestones · {pathway.workYears} yr(s) experience logged
            </Text>
          </View>
        </View>

        {/* CAREER GROWTH TOOLKIT SHORTCUTS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 14 }}
          contentContainerStyle={{ gap: 8 }}
        >
          {[
            { label: "Skill Radar Test", icon: "analytics-outline", tab: "growth" },
            { label: "Coding Sandbox", icon: "terminal-outline", tab: "labs" },
            { label: "Capstones", icon: "layers-outline", tab: "labs" },
            { label: "Mentor Hours", icon: "videocam-outline", tab: "community" },
            { label: "Certificates", icon: "ribbon-outline", tab: "credentials" },
            { label: "Job Matcher", icon: "briefcase-outline", tab: "growth" },
          ].map((tool) => (
            <TouchableOpacity
              key={tool.label}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                backgroundColor: "#0F172A",
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderRadius: 10,
              }}
              onPress={() =>
                navigation.navigate("CareerHubScreen", { initialTab: tool.tab })
              }
            >
              <Ionicons name={tool.icon as any} size={14} color="#38BDF8" />
              <Text style={{ color: "#FFFFFF", fontSize: 12, fontWeight: "700" }}>
                {tool.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* TRACK QUICK SWITCHER */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 14 }}
          contentContainerStyle={{ gap: 8 }}
        >
          {CAREER_TRACKS.map((t) => {
            const active = t.id === pathway.track.id;
            return (
              <TouchableOpacity
                key={t.id}
                style={[
                  styles.trackTab,
                  active && {
                    backgroundColor: t.accentColor,
                    borderColor: t.accentColor,
                  },
                ]}
                onPress={() => {
                  if (!active) {
                    authService.saveCareerProfile({
                      trackId: t.id,
                      currentRoleTitle: t.defaultCurrentRole,
                      currentLevel: t.defaultCurrentLevel,
                      targetRoleTitle: t.defaultTargetRole,
                      targetLevel: t.defaultTargetLevel,
                      targetYears: pathway.profile.targetYears,
                      positioningStatement: `Growing from ${t.defaultCurrentRole} to ${t.defaultTargetRole} in ${pathway.profile.targetYears} years.`,
                      completedPathwayMilestones:
                        pathway.profile.completedPathwayMilestones || [],
                    });
                  }
                }}
              >
                <Text
                  style={[
                    styles.trackTabText,
                    active && { color: "#FFFFFF" },
                  ]}
                >
                  {t.shortName}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* YEAR 1 / YEAR 2 / YEAR 3 TABS */}
        <View style={styles.yearTabsRow}>
          {pathway.stages.map((stage) => {
            const selected = stage.stageId === activeStageView.stageId;
            return (
              <TouchableOpacity
                key={stage.stageId}
                style={[
                  styles.yearTab,
                  selected && {
                    borderColor: stage.accentColor,
                    backgroundColor: stage.softBg,
                  },
                ]}
                onPress={() => setSelectedStageId(stage.stageId)}
              >
                <View style={styles.yearTabTop}>
                  <Text
                    style={[
                      styles.yearTabNum,
                      selected && { color: stage.accentColor },
                    ]}
                  >
                    Year {stage.yearNumber}
                  </Text>
                  {stage.status === "completed" && (
                    <Ionicons
                      name="checkmark-circle"
                      size={14}
                      color="#16A34A"
                    />
                  )}
                </View>
                <Text style={styles.yearTabPct}>{stage.progressPct}%</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* SELECTED YEAR OVERVIEW */}
        <View
          style={[
            styles.stageCard,
            {
              borderColor: activeStageView.accentColor,
              backgroundColor: "#FFFFFF",
            },
          ]}
        >
          <View style={styles.stageHeaderRow}>
            <View
              style={[
                styles.districtBadge,
                { backgroundColor: activeStageView.softBg },
              ]}
            >
              <Text
                style={[
                  styles.districtBadgeText,
                  { color: activeStageView.accentColor },
                ]}
              >
                YEAR {activeStageView.yearNumber} ·{" "}
                {activeStageView.districtName.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.stageCount}>
              {activeStageView.completedCount}/{activeStageView.totalCount} Done
            </Text>
          </View>

          <Text style={styles.stageTitle}>{activeStageView.title}</Text>
          <Text style={styles.stageTransition}>
            {activeStageView.transitionLabel}
          </Text>
          <Text style={styles.stageFocus}>{activeStageView.focusSummary}</Text>

          <View style={styles.skillChipRow}>
            {activeStageView.targetSkills.map((sk, idx) => (
              <View key={idx} style={styles.skillChip}>
                <Text style={styles.skillChipText}>{sk}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ACTIONABLE MILESTONES */}
        <Text style={styles.sectionTitle}>
          Year {activeStageView.yearNumber} Milestones & Actions
        </Text>
        {activeStageView.milestones.map((m) => (
          <View
            key={m.id}
            style={[
              styles.milestoneCard,
              m.completed && styles.milestoneCardDone,
            ]}
          >
            <View style={styles.milestoneTop}>
              <TouchableOpacity
                disabled={m.autoTracked}
                onPress={() => authService.toggleCareerMilestone(m.id)}
              >
                <Ionicons
                  name={
                    m.completed
                      ? "checkmark-circle"
                      : m.autoTracked
                        ? "ellipse-outline"
                        : "square-outline"
                  }
                  size={22}
                  color={m.completed ? "#16A34A" : "#64748B"}
                />
              </TouchableOpacity>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.milestoneTitle}>{m.title}</Text>
                <Text style={styles.milestoneDesc}>{m.description}</Text>
                <View style={styles.milestoneMetaRow}>
                  <Text style={styles.milestoneTag}>{m.outcomeBadge}</Text>
                  <Text style={styles.milestoneEffort}>
                    ⏱ {m.estimatedEffort}
                  </Text>
                  <Text
                    style={[
                      styles.milestoneStatus,
                      m.completed && { color: "#15803D" },
                    ]}
                  >
                    {m.statusLabel}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.milestoneBtn,
                m.completed && styles.milestoneBtnDone,
              ]}
              onPress={() => handleMilestoneAction(m)}
            >
              <Text
                style={[
                  styles.milestoneBtnText,
                  m.completed && styles.milestoneBtnTextDone,
                ]}
              >
                {getMilestoneCta(m)}
              </Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* MENTOR & CORE COURSES MATCHED TO THIS STAGE (PHASE 3) */}
        <View style={styles.matchedCoursesSection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>
              Courses for Year {activeStageView.yearNumber}
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("CoursesCentralPage")}
            >
              <Text style={styles.seeAllText}>All Courses →</Text>
            </TouchableOpacity>
          </View>

          {activeStageView.matchedCourses.length === 0 ? (
            <View style={styles.emptyCoursesCard}>
              <Text style={styles.emptyCoursesText}>
                No Mentor courses have been tagged for Year{" "}
                {activeStageView.yearNumber} of {pathway.track.name} yet.
                Verified Mentors can publish courses for this exact career stage
                in Mentor Studio.
              </Text>
              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={() => navigation.navigate("CoursesCentralPage")}
              >
                <Text style={styles.secondaryBtnText}>
                  Browse Full Course Catalog →
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            activeStageView.matchedCourses.map((course) => {
              const isPaid =
                typeof course.price === "number" && course.price > 0;
              const isDone = (user.completedCourses || []).includes(course.id);
              return (
                <TouchableOpacity
                  key={course.id}
                  style={[
                    styles.courseRowCard,
                    { backgroundColor: course.color || "#EEF2FF" },
                  ]}
                  onPress={() =>
                    navigation.navigate("CourseDescription", { course })
                  }
                >
                  <View style={{ flex: 1 }}>
                    <View style={styles.courseBadgeRow}>
                      <Text style={styles.courseRowTitle}>{course.title}</Text>
                      {isDone && (
                        <Ionicons
                          name="checkmark-circle"
                          size={16}
                          color="#16A34A"
                        />
                      )}
                    </View>
                    <Text style={styles.courseRowMeta}>
                      {course.level} · {course.estimatedTime} ·{" "}
                      {isPaid ? `$${course.price?.toFixed(2)}` : "Free"}
                      {course.instructorName
                        ? ` · Mentor: ${course.instructorName}`
                        : ""}
                    </Text>
                  </View>
                  <Ionicons name="arrow-forward" size={18} color="#1D4ED8" />
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {/* STRATEGIC POSITIONING & GRAND MENTOR CTA */}
        <View style={styles.mentorBridgeCard}>
          <Text style={styles.mentorBridgeEyebrow}>
            LONG-TERM DESTINATION
          </Text>
          <Text style={styles.mentorBridgeTitle}>
            From {pathway.profile.currentLevel} to Verified Mentor
          </Text>
          <Text style={styles.mentorBridgeText}>
            Every course completed, test passed, challenge solved, and role
            logged on your Work Experience timeline builds verifiable proof for
            your Mentor application.
          </Text>
          <View style={styles.bridgeBtnRow}>
            <TouchableOpacity
              style={[styles.primaryBtn, { flex: 1 }]}
              onPress={() => navigation.navigate("ProfileScreen")}
            >
              <Text style={styles.primaryBtnText}>Update Work Experience</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.darkBtn, { flex: 1 }]}
              onPress={() => navigation.navigate("BecomeMentorScreen")}
            >
              <Text style={styles.primaryBtnText}>Mentor Criteria →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* CONFIGURE CAREER GOAL MODAL */}
      <Modal
        visible={configVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setConfigVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Customize Your Pathway</Text>
              <TouchableOpacity onPress={() => setConfigVisible(false)}>
                <Ionicons name="close" size={22} color="#334155" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.inputLabel}>Field / Career Track</Text>
              <View style={styles.choiceRow}>
                {CAREER_TRACKS.map((t) => (
                  <TouchableOpacity
                    key={t.id}
                    style={[
                      styles.choiceChip,
                      trackId === t.id && styles.choiceChipActive,
                    ]}
                    onPress={() => handleTrackPick(t.id)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        trackId === t.id && styles.choiceChipTextActive,
                      ]}
                    >
                      {t.shortName}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Current Role</Text>
              <TextInput
                style={styles.modalInput}
                value={currentRoleTitle}
                onChangeText={setCurrentRoleTitle}
                placeholder="e.g., Intern Frontend Engineer"
              />

              <Text style={styles.inputLabel}>Current Level</Text>
              <View style={styles.choiceRow}>
                {CAREER_LEVELS.map((lvl) => (
                  <TouchableOpacity
                    key={lvl}
                    style={[
                      styles.choiceChip,
                      currentLevel === lvl && styles.choiceChipActive,
                    ]}
                    onPress={() => setCurrentLevel(lvl)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        currentLevel === lvl && styles.choiceChipTextActive,
                      ]}
                    >
                      {lvl}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Target Role</Text>
              <TextInput
                style={styles.modalInput}
                value={targetRoleTitle}
                onChangeText={setTargetRoleTitle}
                placeholder="e.g., Intermediate Frontend Engineer"
              />

              <Text style={styles.inputLabel}>Target Level</Text>
              <View style={styles.choiceRow}>
                {CAREER_LEVELS.map((lvl) => (
                  <TouchableOpacity
                    key={lvl}
                    style={[
                      styles.choiceChip,
                      targetLevel === lvl && styles.choiceChipActive,
                    ]}
                    onPress={() => setTargetLevel(lvl)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        targetLevel === lvl && styles.choiceChipTextActive,
                      ]}
                    >
                      {lvl}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Target Timeline</Text>
              <View style={styles.choiceRow}>
                {([1, 2, 3] as Array<1 | 2 | 3>).map((yr) => (
                  <TouchableOpacity
                    key={yr}
                    style={[
                      styles.choiceChip,
                      targetYears === yr && styles.choiceChipActive,
                    ]}
                    onPress={() => setTargetYears(yr)}
                  >
                    <Text
                      style={[
                        styles.choiceChipText,
                        targetYears === yr && styles.choiceChipTextActive,
                      ]}
                    >
                      {yr} {yr === 1 ? "Year" : "Years"}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.inputLabel}>Positioning Focus</Text>
              <TextInput
                style={[styles.modalInput, { height: 74 }]}
                multiline
                value={positioningStatement}
                onChangeText={setPositioningStatement}
                placeholder="What makes you stand out in your field?"
              />

              <TouchableOpacity
                style={[styles.primaryBtn, { marginTop: 16 }]}
                onPress={handleSaveConfig}
              >
                <Text style={styles.primaryBtnText}>Save Career Pathway</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default PathwayScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 36,
    paddingBottom: 14,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  back: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  headerTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  scroll: { flex: 1, paddingHorizontal: 16, paddingTop: 16 },
  heroCard: {
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  rankPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  rankPillText: { fontSize: 11, fontWeight: "900" },
  customizeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  customizeBtnText: { fontSize: 12, fontWeight: "800", color: "#1D4ED8" },
  heroTrack: { fontSize: 13, fontWeight: "800", color: "#475569" },
  heroJourney: {
    fontSize: 20,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 2,
  },
  heroSub: {
    fontSize: 13,
    color: "#334155",
    marginTop: 6,
    lineHeight: 19,
  },
  readinessWrap: { marginTop: 14 },
  readinessHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  readinessTitle: { fontSize: 12, fontWeight: "800", color: "#1E293B" },
  readinessPct: { fontSize: 13, fontWeight: "900", color: "#0F172A" },
  progressBarBg: {
    height: 9,
    backgroundColor: "#CBD5E1",
    borderRadius: 999,
    overflow: "hidden",
  },
  progressBarFill: { height: "100%", borderRadius: 999 },
  readinessMeta: {
    fontSize: 11,
    fontWeight: "700",
    color: "#475569",
    marginTop: 6,
  },
  trackTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  trackTabText: { fontSize: 12, fontWeight: "800", color: "#334155" },
  yearTabsRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  yearTab: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
  },
  yearTabTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  yearTabNum: { fontSize: 13, fontWeight: "900", color: "#334155" },
  yearTabPct: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 4,
  },
  stageCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1.5,
  },
  stageHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  districtBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  districtBadgeText: { fontSize: 10, fontWeight: "900" },
  stageCount: { fontSize: 12, fontWeight: "800", color: "#334155" },
  stageTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  stageTransition: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2563EB",
    marginTop: 2,
  },
  stageFocus: {
    fontSize: 13,
    color: "#475569",
    marginTop: 6,
    lineHeight: 19,
  },
  skillChipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 12,
  },
  skillChip: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  skillChipText: { fontSize: 11, fontWeight: "700", color: "#1E293B" },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 10,
  },
  seeAllText: { fontSize: 13, fontWeight: "800", color: "#2563EB" },
  milestoneCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  milestoneCardDone: {
    backgroundColor: "#F0FDF4",
    borderColor: "#BBF7D0",
  },
  milestoneTop: { flexDirection: "row", alignItems: "flex-start" },
  milestoneTitle: { fontSize: 15, fontWeight: "800", color: "#0F172A" },
  milestoneDesc: {
    fontSize: 13,
    color: "#475569",
    marginTop: 3,
    lineHeight: 18,
  },
  milestoneMetaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  milestoneTag: {
    fontSize: 11,
    fontWeight: "800",
    color: "#1D4ED8",
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  milestoneEffort: { fontSize: 11, fontWeight: "600", color: "#64748B" },
  milestoneStatus: { fontSize: 11, fontWeight: "800", color: "#475569" },
  milestoneBtn: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "#2563EB",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  milestoneBtnDone: {
    backgroundColor: "#DCFCE7",
  },
  milestoneBtnText: { color: "#FFFFFF", fontSize: 12, fontWeight: "800" },
  milestoneBtnTextDone: { color: "#15803D" },
  matchedCoursesSection: { marginTop: 14, marginBottom: 16 },
  emptyCoursesCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  emptyCoursesText: { fontSize: 13, color: "#475569", lineHeight: 19 },
  secondaryBtn: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  secondaryBtnText: { color: "#1D4ED8", fontSize: 12, fontWeight: "800" },
  courseRowCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 14,
    marginBottom: 8,
  },
  courseBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  courseRowTitle: { fontSize: 15, fontWeight: "900", color: "#0F172A" },
  courseRowMeta: { fontSize: 12, color: "#334155", marginTop: 3 },
  mentorBridgeCard: {
    backgroundColor: "#0F172A",
    borderRadius: 18,
    padding: 18,
    marginTop: 6,
  },
  mentorBridgeEyebrow: {
    fontSize: 10,
    fontWeight: "900",
    color: "#93C5FD",
    letterSpacing: 0.8,
  },
  mentorBridgeTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 4,
  },
  mentorBridgeText: {
    fontSize: 13,
    color: "#CBD5E1",
    marginTop: 6,
    lineHeight: 19,
  },
  bridgeBtnRow: { flexDirection: "row", gap: 8, marginTop: 14 },
  primaryBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  darkBtn: {
    backgroundColor: "#059669",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryBtnText: { color: "#FFFFFF", fontSize: 13, fontWeight: "900" },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 20,
    maxHeight: "88%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  modalTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A" },
  inputLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#334155",
    marginTop: 10,
    marginBottom: 6,
  },
  modalInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 11,
    fontSize: 14,
    color: "#0F172A",
  },
  choiceRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  choiceChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  choiceChipActive: { backgroundColor: "#DBEAFE", borderColor: "#2563EB" },
  choiceChipText: { fontSize: 12, fontWeight: "700", color: "#334155" },
  choiceChipTextActive: { color: "#1D4ED8" },
});
