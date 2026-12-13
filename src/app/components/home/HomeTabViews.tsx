import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  PublicMentorDirectoryRecord,
  UserType,
} from "../../utils/TypesAndInterface/TypesAndInterface";
import { authService } from "../../redux/configration/auth.service";
import { COHORT_CATALOG } from "../../utils/Constants/careerSuiteData";
import {
  computePersonalizedLearningPlan,
  TrackCourseProgressItem,
} from "../../utils/Constants/careerPathways";
import { fetchVerifiedMentorsFromFirestore } from "../../services/firebaseRepository";

interface SharedTabProps {
  user: UserType;
  courses: any[];
  pathwaySummary: any;
  isAuthenticated: boolean;
  isMentor: boolean;
  unreadNotificationsCount: number;
  navigation: any;
  navigateProtected: (
    screen: string,
    featureLabel: string,
    params?: Record<string, any>
  ) => void;
}

const getInitials = (user: UserType): string => {
  const f = (user?.firstName || "").trim();
  const l = (user?.lastName || "").trim();
  if (f || l) return `${f.charAt(0)}${l.charAt(0)}`.toUpperCase();
  return (user?.initials || "KC").toUpperCase().slice(0, 2);
};

// ============================================================================
// 1. LEARNING TAB VIEW (CAREER-CHOICE-DRIVEN STRUCTURED CURRICULUM)
// ============================================================================
export const LearningTabView: React.FC<SharedTabProps> = ({
  user,
  courses,
  isAuthenticated,
  isMentor,
  navigation,
  navigateProtected,
}) => {
  const plan = useMemo(
    () => computePersonalizedLearningPlan(user, courses),
    [user, courses]
  );

  const [selectedView, setSelectedView] = useState<string>(
    isAuthenticated ? "My Track" : "All"
  );

  useEffect(() => {
    if (isAuthenticated && selectedView === "All") {
      setSelectedView("My Track");
    }
  }, [isAuthenticated]);

  const categories = isAuthenticated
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

  const completedMap = user?.completedModules || {};
  const totalCompletedModules = Object.values(completedMap).reduce(
    (sum: number, arr: any) => sum + (Array.isArray(arr) ? arr.length : 0),
    0
  );

  const filteredCatalogCourses = useMemo(() => {
    if (selectedView === "All" || selectedView === "My Track") return courses;
    return courses.filter((c) => {
      const text = `${c.id || ""} ${c.title} ${c.description} ${(c.pathwayTracks || []).join(" ")}`.toLowerCase();
      if (selectedView === "AI & Engineering") {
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
      if (selectedView === "Design & Creator") {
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
      if (selectedView === "Science & Strategy") {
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
      if (selectedView === "Cloud & Security") {
        return (
          text.includes("cloud") ||
          text.includes("devops") ||
          text.includes("cyber") ||
          text.includes("security")
        );
      }
      return true;
    });
  }, [courses, selectedView]);

  const renderTrackCourseItem = (item: TrackCourseProgressItem) => {
    const { course } = item;
    const isPaid = typeof course.price === "number" && course.price > 0;

    return (
      <TouchableOpacity
        key={course.id}
        style={styles.courseListCard}
        onPress={() =>
          navigateProtected("CourseDescription", course.title, { course })
        }
      >
        <View
          style={[
            styles.courseColorTile,
            { backgroundColor: course.color || "#EFF6FF" },
          ]}
        >
          <Text style={styles.stageTileText}>Y{item.stageYear}</Text>
        </View>

        <View style={{ flex: 1 }}>
          <View style={styles.courseListTop}>
            <Text style={styles.courseListTitle} numberOfLines={1}>
              {course.title}
            </Text>
            <Text style={styles.coursePriceText}>
              {isPaid ? `$${(course.price || 0).toFixed(2)}` : "Free"}
            </Text>
          </View>

          <Text style={styles.courseListMeta} numberOfLines={1}>
            {item.isCore ? "Core Track" : "Elective"} · Year {item.stageYear} ·{" "}
            {item.completedModulesCount}/{item.totalModulesCount} modules
            {item.remainingHours > 0 ? ` · ~${item.remainingHours}h left` : " · Completed"}
          </Text>

          {isAuthenticated && item.totalModulesCount > 0 ? (
            <View style={styles.miniProgressWrap}>
              <View style={styles.miniProgressTrack}>
                <View
                  style={[
                    styles.miniProgressFill,
                    item.isCompleted && { backgroundColor: "#16A34A" },
                    { width: `${item.progressPct}%` as any },
                  ]}
                />
              </View>
              <Text style={styles.miniProgressLabel}>{item.progressPct}%</Text>
            </View>
          ) : null}

          {item.nextModuleTitle && isAuthenticated ? (
            <Text style={styles.nextModuleHint} numberOfLines={1}>
              Next: {item.nextModuleTitle}
            </Text>
          ) : null}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.tabWrap}>
      {/* PERSONALIZED LEARNING HERO */}
      <View style={styles.darkBanner}>
        <View style={styles.bannerTopRow}>
          <Text style={styles.bannerEyebrow}>
            {isAuthenticated
              ? `CURRICULUM · ${plan.track.name.toUpperCase()}`
              : "KNOWLEDGE CITY LEARNING STUDIO"}
          </Text>
          {isAuthenticated && (
            <TouchableOpacity
              style={styles.switchFieldBtn}
              onPress={() => navigation.navigate("ProfileScreen")}
            >
              <Ionicons name="swap-horizontal" size={13} color="#93C5FD" />
              <Text style={styles.switchFieldText}>Change Field</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.bannerTitle}>
          {isAuthenticated
            ? `${plan.coreCompletionPct}% of ${plan.track.shortName} Core Mastered`
            : `Build verifiable mastery across ${courses.length} tech tracks`}
        </Text>
        <Text style={styles.bannerSub}>
          {isAuthenticated
            ? plan.estimatedHoursRemaining > 0
              ? `${plan.coreCompletedModules}/${plan.coreTotalModules} core modules done · ~${plan.estimatedHoursRemaining} hrs left (~${plan.estimatedWeeksToCompleteCore} wks at ${plan.weeklyStudyGoalHours} hrs/wk)`
              : `Core track modules complete! ${totalCompletedModules} total modules finished across Knowledge City.`
            : "Sign in and pick your career field to unlock a structured curriculum, pace planner, and verified mastery checks."}
        </Text>

        {isAuthenticated && (
          <View style={styles.darkProgressTrack}>
            <View
              style={[
                styles.darkProgressFill,
                { width: `${plan.coreCompletionPct}%` as any },
              ]}
            />
          </View>
        )}

        {!isAuthenticated ? (
          <TouchableOpacity
            style={styles.bannerPrimaryBtn}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text style={styles.bannerPrimaryBtnText}>
              Sign In to Start Learning
            </Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <View style={styles.bannerActionRow}>
            <TouchableOpacity
              style={[styles.bannerActionBtn, { flex: 1 }]}
              onPress={() =>
                navigateProtected("CareerHubScreen", "Coding Sandbox", {
                  initialTab: "labs",
                })
              }
            >
              <Ionicons name="terminal-outline" size={15} color="#FFFFFF" />
              <Text style={styles.bannerActionBtnText}>Coding Labs</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.bannerActionBtn, { flex: 1 }]}
              onPress={() =>
                navigateProtected("ReflectionsCentralPage", "Reflections")
              }
            >
              <Ionicons name="checkmark-done-outline" size={15} color="#FFFFFF" />
              <Text style={styles.bannerActionBtnText}>Reflections</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.bannerActionBtn, { flex: 1 }]}
              onPress={() =>
                navigateProtected("ChallengeCentralPage", "Mind Challenges")
              }
            >
              <Ionicons name="flash-outline" size={15} color="#FFFFFF" />
              <Text style={styles.bannerActionBtnText}>Challenges</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* UP NEXT RECOMMENDED MODULE CARD */}
      {isAuthenticated && plan.nextRecommendedItem && (
        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.upNextCard}
          onPress={() =>
            navigateProtected(
              "CourseDescription",
              plan.nextRecommendedItem!.course.title,
              { course: plan.nextRecommendedItem!.course }
            )
          }
        >
          <View style={styles.upNextTop}>
            <Text style={styles.upNextEyebrow}>
              UP NEXT IN {plan.track.shortName.toUpperCase()} · YEAR{" "}
              {plan.nextRecommendedItem.stageYear}
            </Text>
            <Text style={styles.upNextPct}>
              {plan.nextRecommendedItem.progressPct}%
            </Text>
          </View>
          <Text style={styles.upNextTitle}>
            {plan.nextRecommendedItem.course.title}
          </Text>
          <Text style={styles.upNextSub} numberOfLines={2}>
            {plan.nextRecommendedItem.nextModuleTitle
              ? `Resume module: ${plan.nextRecommendedItem.nextModuleTitle}`
              : "All modules finished — review lessons or take the Reflections exam."}
          </Text>
          <View style={styles.upNextFooter}>
            <Text style={styles.upNextCta}>
              {plan.nextRecommendedItem.completedModulesCount > 0
                ? "Continue Course"
                : "Start Core Course"}
            </Text>
            <Ionicons name="arrow-forward" size={15} color="#2563EB" />
          </View>
        </TouchableOpacity>
      )}

      {/* FILTER BAR */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={{ gap: 8, paddingRight: 12 }}
      >
        {categories.map((cat) => {
          const active = selectedView === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.filterBtn, active && styles.filterBtnActive]}
              onPress={() => setSelectedView(cat)}
            >
              <Text
                style={[
                  styles.filterBtnText,
                  active && styles.filterBtnTextActive,
                ]}
              >
                {cat === "My Track" ? `My Track (${plan.track.shortName})` : cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* MY TRACK STRUCTURED VIEW VS CATEGORY VIEW */}
      {selectedView === "My Track" && isAuthenticated ? (
        <View>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeading}>
              Core Curriculum ({plan.coreCourses.length})
            </Text>
            <TouchableOpacity
              onPress={() => navigateProtected("PathwayScreen", "Career Roadmap")}
            >
              <Text style={styles.sectionLink}>View 3-Yr Roadmap</Text>
            </TouchableOpacity>
          </View>

          {plan.coreCourses.map(renderTrackCourseItem)}

          {plan.supportingCourses.length > 0 && (
            <>
              <View style={[styles.sectionHeaderRow, { marginTop: 14 }]}>
                <Text style={styles.sectionHeading}>
                  Recommended Electives ({plan.supportingCourses.length})
                </Text>
                <TouchableOpacity onPress={() => setSelectedView("All")}>
                  <Text style={styles.sectionLink}>Browse All</Text>
                </TouchableOpacity>
              </View>
              {plan.supportingCourses.map(renderTrackCourseItem)}
            </>
          )}
        </View>
      ) : (
        <View>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeading}>
              {selectedView === "All"
                ? `All Courses (${filteredCatalogCourses.length})`
                : `${selectedView} (${filteredCatalogCourses.length})`}
            </Text>
            <TouchableOpacity
              onPress={() =>
                navigateProtected("CoursesCentralPage", "All Courses")
              }
            >
              <Text style={styles.sectionLink}>Full Catalog</Text>
            </TouchableOpacity>
          </View>

          {filteredCatalogCourses.map((course) => {
            const doneCount = (completedMap[course.id] || []).length;
            const totalMods = course.modules?.length || 0;
            const pct =
              totalMods > 0
                ? Math.min(100, Math.round((doneCount / totalMods) * 100))
                : 0;
            const isPaid = typeof course.price === "number" && course.price > 0;

            return (
              <TouchableOpacity
                key={course.id}
                style={styles.courseListCard}
                onPress={() =>
                  navigateProtected("CourseDescription", course.title, {
                    course,
                  })
                }
              >
                <View
                  style={[
                    styles.courseColorTile,
                    { backgroundColor: course.color || "#EFF6FF" },
                  ]}
                >
                  <Ionicons name="layers-outline" size={22} color="#1E3A8A" />
                </View>

                <View style={{ flex: 1 }}>
                  <View style={styles.courseListTop}>
                    <Text style={styles.courseListTitle} numberOfLines={1}>
                      {course.title}
                    </Text>
                    <Text style={styles.coursePriceText}>
                      {isPaid ? `$${course.price.toFixed(2)}` : "Free"}
                    </Text>
                  </View>

                  <Text style={styles.courseListMeta} numberOfLines={1}>
                    {course.level} · {totalMods} Modules · {course.estimatedTime}
                  </Text>

                  {isAuthenticated && totalMods > 0 ? (
                    <View style={styles.miniProgressWrap}>
                      <View style={styles.miniProgressTrack}>
                        <View
                          style={[
                            styles.miniProgressFill,
                            { width: `${pct}%` as any },
                          ]}
                        />
                      </View>
                      <Text style={styles.miniProgressLabel}>{pct}%</Text>
                    </View>
                  ) : (
                    <Text style={styles.courseActionInline}>
                      {isAuthenticated
                        ? "Start learning →"
                        : "Sign in to start →"}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* MENTOR STUDIO INVITE */}
      <TouchableOpacity
        style={styles.mentorCallout}
        onPress={() =>
          navigateProtected(
            isMentor ? "CreateCoursePage" : "BecomeMentorScreen",
            isMentor ? "Mentor Studio" : "Become a Mentor"
          )
        }
      >
        <View style={styles.mentorCalloutIcon}>
          <Ionicons name="school-outline" size={22} color="#2563EB" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.mentorCalloutTitle}>
            {isMentor ? "Open Mentor Course Studio" : "Teach on Knowledge City"}
          </Text>
          <Text style={styles.mentorCalloutSub}>
            {isMentor
              ? "Publish structured courses and keep 85% of every enrollment."
              : "Complete courses, reflections, or challenges to qualify as a Verified Mentor."}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#2563EB" />
      </TouchableOpacity>
    </View>
  );
};

// ============================================================================
// 2. CAREER TAB VIEW (CAREER-CHOICE COMPETENCY MATRIX + LIVE FIRESTORE DATA)
// ============================================================================
export const CareerTabView: React.FC<SharedTabProps> = ({
  user,
  courses,
  pathwaySummary,
  isAuthenticated,
  navigation,
  navigateProtected,
}) => {
  const plan = useMemo(
    () => computePersonalizedLearningPlan(user, courses),
    [user, courses]
  );

  const [liveMentors, setLiveMentors] = useState<PublicMentorDirectoryRecord[]>(
    []
  );
  const [loadingMentors, setLoadingMentors] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setLiveMentors([]);
      setLoadingMentors(false);
      return;
    }
    let active = true;
    setLoadingMentors(true);
    fetchVerifiedMentorsFromFirestore()
      .then((records) => {
        if (!active) return;
        // Prioritize mentors matching the user's selected career track
        const sorted = [...records].sort((a, b) => {
          const aMatch = a.trackId === pathwaySummary.track.id ? 0 : 1;
          const bMatch = b.trackId === pathwaySummary.track.id ? 0 : 1;
          return aMatch - bMatch;
        });
        setLiveMentors(sorted);
      })
      .finally(() => {
        if (active) setLoadingMentors(false);
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated, pathwaySummary.track.id]);

  const trackCohort = useMemo(() => {
    return (
      COHORT_CATALOG.find((c) => c.trackId === pathwaySummary.track.id) ||
      COHORT_CATALOG[0]
    );
  }, [pathwaySummary.track.id]);

  const tools = [
    {
      title: `${pathwaySummary.profile.targetYears}-Year Pathway`,
      subtitle: `${pathwaySummary.readinessPct}% ready · ${pathwaySummary.completedMilestones}/${pathwaySummary.totalMilestones} milestones complete`,
      icon: "trending-up-outline" as const,
      bg: "#EFF6FF",
      color: "#2563EB",
      screen: "PathwayScreen",
      label: "My Pathway",
    },
    {
      title: "Career Growth Hub",
      subtitle: "Diagnostics, Sandbox Labs, Capstones, Resume & Job Matcher",
      icon: "rocket-outline" as const,
      bg: "#F5F3FF",
      color: "#7C3AED",
      screen: "CareerHubScreen",
      label: "Career Growth Hub",
    },
    {
      title: "Career Map",
      subtitle: `Visual districts for ${pathwaySummary.track.shortName}`,
      icon: "map-outline" as const,
      bg: "#ECFDF5",
      color: "#059669",
      screen: "CityMapPage",
      label: "Career Map",
    },
    {
      title: "Become a Mentor",
      subtitle: "Qualification tracker, KYC & 85% course payout",
      icon: "ribbon-outline" as const,
      bg: "#FFF7ED",
      color: "#EA580C",
      screen: "BecomeMentorScreen",
      label: "Become a Mentor",
    },
  ];

  return (
    <View style={styles.tabWrap}>
      {/* PATHWAY HERO */}
      <View style={styles.darkBanner}>
        <View style={styles.bannerTopRow}>
          <Text style={styles.bannerEyebrow}>
            {pathwaySummary.track.name.toUpperCase()} ·{" "}
            {pathwaySummary.profile.targetYears}-YEAR PLAN
          </Text>
          {isAuthenticated && (
            <TouchableOpacity
              style={styles.switchFieldBtn}
              onPress={() => navigation.navigate("ProfileScreen")}
            >
              <Ionicons name="options-outline" size={13} color="#93C5FD" />
              <Text style={styles.switchFieldText}>Change Career</Text>
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.bannerTitle}>
          {pathwaySummary.profile.currentRoleTitle} →{" "}
          {pathwaySummary.profile.targetRoleTitle}
        </Text>
        <Text style={styles.bannerSub}>
          Rank: {pathwaySummary.rank.title} · {pathwaySummary.readinessPct}%
          Readiness · {plan.weeklyStudyGoalHours} hrs/wk goal
        </Text>

        <View style={styles.darkProgressTrack}>
          <View
            style={[
              styles.darkProgressFill,
              { width: `${pathwaySummary.readinessPct}%` as any },
            ]}
          />
        </View>

        <TouchableOpacity
          style={styles.bannerPrimaryBtn}
          onPress={() =>
            navigateProtected("PathwayScreen", "your Career Pathway")
          }
        >
          <Text style={styles.bannerPrimaryBtnText}>
            {isAuthenticated
              ? "Open Full Career Roadmap"
              : "Sign In to Build Your Roadmap"}
          </Text>
          <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* YEAR 1–3 JOURNEY STRIP */}
      <Text style={styles.sectionHeading}>
        {pathwaySummary.track.shortName} Promotion Stages
      </Text>
      <View style={styles.stagesRow}>
        {(pathwaySummary.stages || []).map((st: any) => (
          <TouchableOpacity
            key={st.stageId}
            style={styles.stageMiniCard}
            onPress={() =>
              navigateProtected("PathwayScreen", `Year ${st.yearNumber}`, {
                stageId: st.stageId,
              })
            }
          >
            <Text style={styles.stageMiniYear}>Year {st.yearNumber}</Text>
            <Text style={styles.stageMiniPct}>{st.progressPct}%</Text>
            <Text style={styles.stageMiniName} numberOfLines={1}>
              {st.districtName}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* TRACK COMPETENCY & SKILL MATRIX */}
      <View style={styles.matrixCard}>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.matrixTitle}>
            {pathwaySummary.track.shortName} Competency Matrix
          </Text>
          <TouchableOpacity
            onPress={() =>
              navigateProtected("CareerHubScreen", "Skill Diagnostic", {
                initialTab: "growth",
              })
            }
          >
            <Text style={styles.sectionLink}>Take Diagnostic</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.matrixCountsRow}>
          <View style={styles.matrixCountBox}>
            <Text style={[styles.matrixCountNum, { color: "#15803D" }]}>
              {plan.verifiedSkillsCount}
            </Text>
            <Text style={styles.matrixCountLabel}>Verified</Text>
          </View>
          <View style={styles.matrixCountBox}>
            <Text style={[styles.matrixCountNum, { color: "#2563EB" }]}>
              {plan.inProgressSkillsCount}
            </Text>
            <Text style={styles.matrixCountLabel}>In Progress</Text>
          </View>
          <View style={styles.matrixCountBox}>
            <Text style={[styles.matrixCountNum, { color: "#64748B" }]}>
              {plan.gapSkillsCount}
            </Text>
            <Text style={styles.matrixCountLabel}>Target Gaps</Text>
          </View>
        </View>

        <View style={styles.matrixChipsWrap}>
          {plan.skillMatrix.slice(0, 10).map((item) => (
            <View
              key={item.skill}
              style={[
                styles.matrixChip,
                item.status === "verified" && styles.matrixChipVerified,
                item.status === "in-progress" && styles.matrixChipProgress,
              ]}
            >
              <Ionicons
                name={
                  item.status === "verified"
                    ? "checkmark-circle"
                    : item.status === "in-progress"
                    ? "time-outline"
                    : "ellipse-outline"
                }
                size={12}
                color={
                  item.status === "verified"
                    ? "#15803D"
                    : item.status === "in-progress"
                    ? "#1D4ED8"
                    : "#64748B"
                }
              />
              <Text
                style={[
                  styles.matrixChipText,
                  item.status === "verified" && { color: "#14532D" },
                  item.status === "in-progress" && { color: "#1E3A8A" },
                ]}
              >
                {item.skill}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* CAREER SUITE TOOLS */}
      <Text style={styles.sectionHeading}>Career Command Tools</Text>
      <View style={styles.toolsList}>
        {tools.map((tool) => (
          <TouchableOpacity
            key={tool.title}
            style={styles.toolRowCard}
            onPress={() => navigateProtected(tool.screen, tool.label)}
          >
            <View style={[styles.toolIconWrap, { backgroundColor: tool.bg }]}>
              <Ionicons name={tool.icon} size={20} color={tool.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.toolRowTitle}>{tool.title}</Text>
              <Text style={styles.toolRowSub}>{tool.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </TouchableOpacity>
        ))}
      </View>

      {/* LIVE VERIFIED MENTORS FROM FIRESTORE */}
      <View style={[styles.sectionHeaderRow, { marginTop: 18 }]}>
        <Text style={styles.sectionHeading}>Verified Mentors</Text>
        <TouchableOpacity
          onPress={() =>
            navigateProtected("CareerHubScreen", "Mentor Office Hours", {
              initialTab: "community",
            })
          }
        >
          <Text style={styles.sectionLink}>Office Hours</Text>
        </TouchableOpacity>
      </View>

      {loadingMentors ? (
        <View style={styles.honestEmptyCard}>
          <Text style={styles.honestEmptySub}>
            Loading verified mentors from Knowledge City...
          </Text>
        </View>
      ) : liveMentors.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, paddingRight: 8 }}
        >
          {liveMentors.map((mentor) => (
            <TouchableOpacity
              key={mentor.uid}
              style={styles.mentorMiniCard}
              onPress={() =>
                navigateProtected("CareerHubScreen", "Mentor Office Hours", {
                  initialTab: "community",
                })
              }
            >
              <View style={styles.mentorMiniHeader}>
                <View style={styles.mentorMiniAvatar}>
                  <Text style={styles.mentorMiniAvatarText}>
                    {mentor.initials}
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.mentorMiniName} numberOfLines={1}>
                    {mentor.name}
                  </Text>
                  <Text style={styles.mentorMiniRole} numberOfLines={1}>
                    {mentor.title}
                  </Text>
                </View>
              </View>
              <Text style={styles.mentorMiniMeta}>
                {mentor.coursesCount} published course
                {mentor.coursesCount === 1 ? "" : "s"} ·{" "}
                {mentor.rateUsd > 0 ? `$${mentor.rateUsd}/session` : "Community Mentor"}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <TouchableOpacity
          style={styles.honestEmptyCard}
          onPress={() =>
            navigateProtected("BecomeMentorScreen", "Become a Mentor")
          }
        >
          <Text style={styles.honestEmptyTitle}>
            No verified mentors listed yet
          </Text>
          <Text style={styles.honestEmptySub}>
            Verified Knowledge City Mentors appear here automatically once they pass KYC and Mentor qualification. Qualify to be the first in {pathwaySummary.track.shortName} →
          </Text>
        </TouchableOpacity>
      )}

      {/* MATCHED ACCOUNTABILITY GUILD */}
      <View style={[styles.sectionHeaderRow, { marginTop: 20 }]}>
        <Text style={styles.sectionHeading}>Your Track Guild</Text>
        <TouchableOpacity
          onPress={() =>
            navigateProtected("CareerHubScreen", "Study Cohorts", {
              initialTab: "community",
            })
          }
        >
          <Text style={styles.sectionLink}>All Guilds</Text>
        </TouchableOpacity>
      </View>

      {trackCohort && (
        <TouchableOpacity
          style={styles.guildRow}
          onPress={() =>
            navigateProtected("CareerHubScreen", trackCohort.name, {
              initialTab: "community",
            })
          }
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.guildTitle}>{trackCohort.name}</Text>
            <Text style={styles.guildMeta}>
              {trackCohort.cadence} · {trackCohort.sprints.length} structured sprints
            </Text>
          </View>
          <Text style={styles.guildLink}>Join →</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

// ============================================================================
// 3. PROFILE TAB VIEW
// ============================================================================
export const ProfileTabView: React.FC<SharedTabProps> = ({
  user,
  courses,
  pathwaySummary,
  isAuthenticated,
  isMentor,
  unreadNotificationsCount,
  navigation,
  navigateProtected,
}) => {
  const initials = getInitials(user);
  const workCount = (user?.workExperience || []).length;
  const testsPassed = (user?.passedTests || []).filter(
    (t) => t.percentage >= 70
  ).length;
  const completedMods = Object.values(user?.completedModules || {}).reduce(
    (sum: number, arr: any) => sum + (Array.isArray(arr) ? arr.length : 0),
    0
  );

  if (!isAuthenticated) {
    return (
      <View style={styles.tabWrap}>
        <View style={styles.guestProfileCard}>
          <View style={styles.guestAvatarCircle}>
            <Ionicons name="person-outline" size={34} color="#2563EB" />
          </View>
          <Text style={styles.guestTitle}>Your Knowledge City Profile</Text>
          <Text style={styles.guestDesc}>
            Sign in or create an account to choose your career field, save your
            3-year pathway, log work experience, and unlock verified Mentor
            status.
          </Text>

          <TouchableOpacity
            style={styles.guestPrimaryBtn}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text style={styles.guestPrimaryBtnText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.guestSecondaryBtn}
            onPress={() => navigation.navigate("SignupScreen")}
          >
            <Text style={styles.guestSecondaryBtnText}>
              Create Free Account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.tabWrap}>
      {/* MEMBER IDENTITY CARD */}
      <View style={styles.profileIdentityCard}>
        <View style={styles.profileLargeAvatar}>
          <Text style={styles.profileLargeInitials}>{initials}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.profileFullName}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={styles.profileEmailText}>{user.email}</Text>
          <Text style={styles.profileMetaLine}>
            {isMentor ? "Verified Mentor" : "Member"} ·{" "}
            {pathwaySummary.track.shortName}
          </Text>
        </View>
      </View>

      {/* STATS STRIP */}
      <View style={styles.profileStatsRow}>
        <View style={styles.profileStatCell}>
          <Text style={styles.profileStatNum}>{completedMods}</Text>
          <Text style={styles.profileStatLabel}>Modules</Text>
        </View>
        <View style={styles.profileStatDivider} />
        <View style={styles.profileStatCell}>
          <Text style={styles.profileStatNum}>{testsPassed}</Text>
          <Text style={styles.profileStatLabel}>Tests Passed</Text>
        </View>
        <View style={styles.profileStatDivider} />
        <View style={styles.profileStatCell}>
          <Text style={styles.profileStatNum}>{workCount}</Text>
          <Text style={styles.profileStatLabel}>Work Roles</Text>
        </View>
      </View>

      {/* ACCOUNT & CAREER MANAGEMENT */}
      <Text style={styles.sectionHeading}>Career Choice & Account</Text>

      <TouchableOpacity
        style={styles.toolRowCard}
        onPress={() => navigation.navigate("ProfileScreen")}
      >
        <View style={[styles.toolIconWrap, { backgroundColor: "#EFF6FF" }]}>
          <Ionicons name="compass-outline" size={20} color="#2563EB" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.toolRowTitle}>
            Career Field: {pathwaySummary.track.name}
          </Text>
          <Text style={styles.toolRowSub}>
            {pathwaySummary.profile.currentRoleTitle} →{" "}
            {pathwaySummary.profile.targetRoleTitle} · Tap to update
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.toolRowCard}
        onPress={() =>
          navigateProtected("NotificationsScreen", "Notifications")
        }
      >
        <View style={[styles.toolIconWrap, { backgroundColor: "#FEF2F2" }]}>
          <Ionicons name="notifications-outline" size={20} color="#DC2626" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.toolRowTitle}>Notifications & Push Alerts</Text>
          <Text style={styles.toolRowSub}>
            {unreadNotificationsCount > 0
              ? `${unreadNotificationsCount} unread alerts`
              : "Manage in-app & device push notifications"}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.toolRowCard}
        onPress={() =>
          navigateProtected("CareerHubScreen", "Certificates & Portfolio", {
            initialTab: "credentials",
          })
        }
      >
        <View style={[styles.toolIconWrap, { backgroundColor: "#ECFDF5" }]}>
          <Ionicons
            name="shield-checkmark-outline"
            size={20}
            color="#059669"
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.toolRowTitle}>Public Portfolio & Certificates</Text>
          <Text style={styles.toolRowSub}>
            Shareable proof across {courses.length} Knowledge City courses
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.toolRowCard}
        onPress={() =>
          navigateProtected(
            isMentor ? "CreateCoursePage" : "BecomeMentorScreen",
            isMentor ? "Mentor Studio" : "Become a Mentor"
          )
        }
      >
        <View style={[styles.toolIconWrap, { backgroundColor: "#FFF7ED" }]}>
          <Ionicons name="bulb-outline" size={20} color="#EA580C" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.toolRowTitle}>
            {isMentor ? "Mentor Course Studio" : "Mentor Qualification Path"}
          </Text>
          <Text style={styles.toolRowSub}>
            {isMentor
              ? "Manage published courses & earnings"
              : "Track KYC, courses, reflections & pitch video"}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.signOutBtn}
        onPress={async () => {
          await authService.handleUserSignout();
        }}
      >
        <Ionicons name="log-out-outline" size={18} color="#DC2626" />
        <Text style={styles.signOutBtnText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tabWrap: {
    paddingTop: 6,
  },
  darkBanner: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  bannerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 8,
  },
  bannerEyebrow: {
    flex: 1,
    fontSize: 11,
    fontWeight: "800",
    color: "#93C5FD",
    letterSpacing: 0.5,
  },
  switchFieldBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.12)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9,
  },
  switchFieldText: {
    color: "#E0F2FE",
    fontSize: 11.5,
    fontWeight: "800",
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#FFFFFF",
    lineHeight: 26,
  },
  bannerSub: {
    fontSize: 13,
    color: "#CBD5E1",
    marginTop: 7,
    lineHeight: 19,
  },
  bannerPrimaryBtn: {
    marginTop: 16,
    backgroundColor: "#2563EB",
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  bannerPrimaryBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
  },
  bannerActionRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 15,
  },
  bannerActionBtn: {
    backgroundColor: "rgba(37, 99, 235, 0.92)",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  bannerActionBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 12,
  },
  darkProgressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "rgba(148, 163, 184, 0.28)",
    marginTop: 14,
    overflow: "hidden",
  },
  darkProgressFill: {
    height: "100%",
    backgroundColor: "#60A5FA",
    borderRadius: 999,
  },
  upNextCard: {
    backgroundColor: "#EFF6FF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    marginBottom: 16,
  },
  upNextTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  upNextEyebrow: {
    fontSize: 10.5,
    fontWeight: "900",
    color: "#1D4ED8",
    letterSpacing: 0.5,
  },
  upNextPct: {
    fontSize: 13,
    fontWeight: "900",
    color: "#1E3A8A",
  },
  upNextTitle: {
    fontSize: 16.5,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 4,
  },
  upNextSub: {
    fontSize: 12.5,
    color: "#475569",
    marginTop: 4,
    lineHeight: 18,
  },
  upNextFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
  },
  upNextCta: {
    fontSize: 13,
    fontWeight: "800",
    color: "#2563EB",
  },
  filterRow: {
    marginBottom: 14,
  },
  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  filterBtnActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  filterBtnText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#475569",
  },
  filterBtnTextActive: {
    color: "#FFFFFF",
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  sectionHeading: {
    fontSize: 16.5,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 10,
  },
  sectionLink: {
    fontSize: 13,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 10,
  },
  courseListCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  courseColorTile: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  stageTileText: {
    fontSize: 15,
    fontWeight: "900",
    color: "#1E3A8A",
  },
  courseListTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  courseListTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
    flex: 1,
  },
  coursePriceText: {
    fontSize: 12.5,
    fontWeight: "800",
    color: "#2563EB",
  },
  courseListMeta: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 3,
  },
  miniProgressWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  miniProgressTrack: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#E2E8F0",
    overflow: "hidden",
  },
  miniProgressFill: {
    height: "100%",
    backgroundColor: "#2563EB",
    borderRadius: 999,
  },
  miniProgressLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: "#334155",
  },
  nextModuleHint: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#2563EB",
    marginTop: 5,
  },
  courseActionInline: {
    fontSize: 12.5,
    fontWeight: "800",
    color: "#2563EB",
    marginTop: 6,
  },
  mentorCallout: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#EFF6FF",
    borderRadius: 18,
    padding: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  mentorCalloutIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  mentorCalloutTitle: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#0F172A",
  },
  mentorCalloutSub: {
    fontSize: 12,
    color: "#475569",
    marginTop: 2,
    lineHeight: 17,
  },
  stagesRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  stageMiniCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  stageMiniYear: {
    fontSize: 11,
    fontWeight: "800",
    color: "#2563EB",
  },
  stageMiniPct: {
    fontSize: 19,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 3,
  },
  stageMiniName: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
    fontWeight: "600",
  },
  matrixCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 18,
  },
  matrixTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 10,
  },
  matrixCountsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  matrixCountBox: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  matrixCountNum: {
    fontSize: 17,
    fontWeight: "900",
  },
  matrixCountLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#64748B",
    marginTop: 2,
  },
  matrixChipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  matrixChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 9,
  },
  matrixChipVerified: {
    backgroundColor: "#DCFCE7",
    borderColor: "#86EFAC",
  },
  matrixChipProgress: {
    backgroundColor: "#DBEAFE",
    borderColor: "#93C5FD",
  },
  matrixChipText: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#475569",
  },
  toolsList: {
    gap: 2,
  },
  toolRowCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  toolIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  toolRowTitle: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#0F172A",
  },
  toolRowSub: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  mentorMiniCard: {
    width: 245,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  mentorMiniHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  mentorMiniAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
  },
  mentorMiniAvatarText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
  mentorMiniName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
  },
  mentorMiniRole: {
    fontSize: 11.5,
    color: "#64748B",
    marginTop: 2,
  },
  mentorMiniMeta: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
    marginTop: 10,
  },
  honestEmptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  honestEmptyTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
  },
  honestEmptySub: {
    fontSize: 12.5,
    color: "#64748B",
    lineHeight: 18,
    marginTop: 4,
  },
  guildRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  guildTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
  },
  guildMeta: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  guildLink: {
    fontSize: 13,
    fontWeight: "800",
    color: "#2563EB",
    marginLeft: 10,
  },
  guestProfileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginTop: 8,
  },
  guestAvatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  guestTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#0F172A",
    textAlign: "center",
  },
  guestDesc: {
    fontSize: 13.5,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 20,
  },
  guestPrimaryBtn: {
    width: "100%",
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  guestPrimaryBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  guestSecondaryBtn: {
    width: "100%",
    marginTop: 10,
    backgroundColor: "#F1F5F9",
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: "center",
  },
  guestSecondaryBtnText: {
    color: "#0F172A",
    fontSize: 14,
    fontWeight: "800",
  },
  profileIdentityCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#0F172A",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
  },
  profileLargeAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.28)",
  },
  profileLargeInitials: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "900",
  },
  profileFullName: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  profileEmailText: {
    fontSize: 12.5,
    color: "#CBD5E1",
    marginTop: 2,
  },
  profileMetaLine: {
    fontSize: 12,
    fontWeight: "700",
    color: "#93C5FD",
    marginTop: 4,
  },
  profileStatsRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  profileStatCell: {
    flex: 1,
    alignItems: "center",
  },
  profileStatNum: {
    fontSize: 19,
    fontWeight: "900",
    color: "#0F172A",
  },
  profileStatLabel: {
    fontSize: 11.5,
    color: "#64748B",
    fontWeight: "600",
    marginTop: 2,
  },
  profileStatDivider: {
    width: 1,
    height: 28,
    backgroundColor: "#E2E8F0",
  },
  signOutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  signOutBtnText: {
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "800",
  },
});
