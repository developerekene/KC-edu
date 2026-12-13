import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { UserType } from "../../utils/TypesAndInterface/TypesAndInterface";
import { authService } from "../../redux/configration/auth.service";
import {
  MENTOR_DIRECTORY,
  STUDY_COHORTS,
} from "../../utils/Constants/careerSuiteData";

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
// 1. LEARNING TAB VIEW
// ============================================================================
export const LearningTabView: React.FC<SharedTabProps> = ({
  user,
  courses,
  isAuthenticated,
  isMentor,
  navigation,
  navigateProtected,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Engineering", "Design & Data", "Cloud & Security"];

  const filteredCourses = useMemo(() => {
    if (selectedCategory === "All") return courses;
    return courses.filter((c) => {
      const text = `${c.title} ${c.description} ${(c.pathwayTracks || []).join(" ")}`.toLowerCase();
      if (selectedCategory === "Engineering") {
        return (
          text.includes("html") ||
          text.includes("javascript") ||
          text.includes("python") ||
          text.includes("backend") ||
          text.includes("frontend")
        );
      }
      if (selectedCategory === "Design & Data") {
        return (
          text.includes("ui/ux") ||
          text.includes("design") ||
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
  }, [courses, selectedCategory]);

  const completedMap = user?.completedModules || {};
  const totalCompletedModules = Object.values(completedMap).reduce(
    (sum: number, arr: any) => sum + (Array.isArray(arr) ? arr.length : 0),
    0
  );
  const completedCoursesCount = courses.filter((c) => {
    const done = (completedMap[c.id] || []).length;
    return c.modules?.length > 0 && done >= c.modules.length;
  }).length;

  return (
    <View style={styles.tabWrap}>
      {/* LEARNING SUMMARY BANNER */}
      <View style={styles.darkBanner}>
        <Text style={styles.bannerEyebrow}>Learning Studio</Text>
        <Text style={styles.bannerTitle}>
          Build verifiable mastery across {courses.length} tech tracks
        </Text>
        <Text style={styles.bannerSub}>
          {isAuthenticated
            ? `${totalCompletedModules} modules completed · ${completedCoursesCount} courses finished · ${(user.passedTests || []).length} reflections passed`
            : "Sign in to start lessons, track module progress, and earn certificates."}
        </Text>

        {!isAuthenticated ? (
          <TouchableOpacity
            style={styles.bannerPrimaryBtn}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text style={styles.bannerPrimaryBtnText}>Sign In to Start Learning</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <View style={styles.bannerActionRow}>
            <TouchableOpacity
              style={[styles.bannerActionBtn, { flex: 1 }]}
              onPress={() =>
                navigateProtected("ChallengeCentralPage", "Mind Challenges")
              }
            >
              <Ionicons name="flash-outline" size={16} color="#FFFFFF" />
              <Text style={styles.bannerActionBtnText}>Challenges</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.bannerActionBtn, { flex: 1 }]}
              onPress={() =>
                navigateProtected("ReflectionsCentralPage", "Reflections")
              }
            >
              <Ionicons name="checkmark-done-outline" size={16} color="#FFFFFF" />
              <Text style={styles.bannerActionBtnText}>Reflections</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* FILTER BAR */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={{ gap: 8, paddingRight: 12 }}
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.filterBtn, active && styles.filterBtnActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.filterBtnText,
                  active && styles.filterBtnTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* COURSE LIST */}
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionHeading}>
          {selectedCategory === "All"
            ? `All Courses (${filteredCourses.length})`
            : `${selectedCategory} (${filteredCourses.length})`}
        </Text>
        <TouchableOpacity
          onPress={() => navigateProtected("CoursesCentralPage", "All Courses")}
        >
          <Text style={styles.sectionLink}>Full Catalog</Text>
        </TouchableOpacity>
      </View>

      {filteredCourses.map((course) => {
        const doneCount = (completedMap[course.id] || []).length;
        const totalMods = course.modules?.length || 0;
        const pct =
          totalMods > 0 ? Math.min(100, Math.round((doneCount / totalMods) * 100)) : 0;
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
                  {isAuthenticated ? "Start learning →" : "Sign in to start →"}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        );
      })}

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
              : "Complete courses, reflections, or challenges to qualify as a Mentor."}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#2563EB" />
      </TouchableOpacity>
    </View>
  );
};

// ============================================================================
// 2. CAREER TAB VIEW
// ============================================================================
export const CareerTabView: React.FC<SharedTabProps> = ({
  user,
  pathwaySummary,
  isAuthenticated,
  navigation,
  navigateProtected,
}) => {
  const tools = [
    {
      title: "3-Year Pathway",
      subtitle: `${pathwaySummary.readinessPct}% ready · Year-by-year milestones`,
      icon: "trending-up-outline" as const,
      bg: "#EFF6FF",
      color: "#2563EB",
      screen: "PathwayScreen",
      label: "My Pathway",
    },
    {
      title: "Career Growth Hub",
      subtitle: "Sandbox Labs, Capstones, Resume & Diagnostics",
      icon: "rocket-outline" as const,
      bg: "#F5F3FF",
      color: "#7C3AED",
      screen: "CareerHubScreen",
      label: "Career Growth Hub",
    },
    {
      title: "Career Map",
      subtitle: "Visual district progression across Year 1–3",
      icon: "map-outline" as const,
      bg: "#ECFDF5",
      color: "#059669",
      screen: "CityMapPage",
      label: "Career Map",
    },
    {
      title: "Become a Mentor",
      subtitle: "Qualification tracker, KYC & 85% payout",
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
        <Text style={styles.bannerEyebrow}>
          {pathwaySummary.profile.targetYears}-Year Career Positioning
        </Text>
        <Text style={styles.bannerTitle}>
          {pathwaySummary.profile.currentRoleTitle} →{" "}
          {pathwaySummary.profile.targetRoleTitle}
        </Text>
        <Text style={styles.bannerSub}>
          Rank: {pathwaySummary.rank.title} · {pathwaySummary.readinessPct}% Readiness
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
            {isAuthenticated ? "Open Full Career Roadmap" : "Sign In to Build Your Roadmap"}
          </Text>
          <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
        </TouchableOpacity>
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

      {/* FEATURED INDUSTRY MENTORS */}
      <View style={[styles.sectionHeaderRow, { marginTop: 22 }]}>
        <Text style={styles.sectionHeading}>Verified Mentors</Text>
        <TouchableOpacity
          onPress={() => navigateProtected("CareerHubScreen", "Mentor Office Hours")}
        >
          <Text style={styles.sectionLink}>Book 1-on-1</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingRight: 8 }}
      >
        {MENTOR_DIRECTORY.map((mentor) => (
          <TouchableOpacity
            key={mentor.id}
            style={styles.mentorMiniCard}
            onPress={() => navigateProtected("CareerHubScreen", "Mentor Office Hours")}
          >
            <View style={styles.mentorMiniHeader}>
              <View style={styles.mentorMiniAvatar}>
                <Text style={styles.mentorMiniAvatarText}>{mentor.initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.mentorMiniName} numberOfLines={1}>
                  {mentor.name}
                </Text>
                <Text style={styles.mentorMiniRole} numberOfLines={1}>
                  {mentor.title} · {mentor.company}
                </Text>
              </View>
            </View>
            <Text style={styles.mentorMiniMeta}>
              {mentor.rating.toFixed(1)} rating · {mentor.sessionsCompleted} sessions · ${mentor.rateUsd}/session
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ACTIVE COHORTS PREVIEW */}
      <View style={[styles.sectionHeaderRow, { marginTop: 22 }]}>
        <Text style={styles.sectionHeading}>Accountability Guilds</Text>
        <TouchableOpacity
          onPress={() => navigateProtected("CareerHubScreen", "Study Cohorts")}
        >
          <Text style={styles.sectionLink}>Join Guild</Text>
        </TouchableOpacity>
      </View>

      {STUDY_COHORTS.slice(0, 2).map((cohort) => (
        <TouchableOpacity
          key={cohort.id}
          style={styles.guildRow}
          onPress={() => navigateProtected("CareerHubScreen", cohort.name)}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.guildTitle}>{cohort.name}</Text>
            <Text style={styles.guildMeta}>
              {cohort.stageLabel} · {cohort.memberCount} members
            </Text>
          </View>
          <Text style={styles.guildLink}>Open →</Text>
        </TouchableOpacity>
      ))}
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
            Sign in or create an account to save your career pathway, track completed courses, log work experience, and unlock verified Mentor status.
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
            <Text style={styles.guestSecondaryBtnText}>Create Free Account</Text>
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
            {isMentor ? "Verified Mentor" : "Member"} · {pathwaySummary.rank.title}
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
      <Text style={styles.sectionHeading}>Account & Portfolio</Text>

      <TouchableOpacity
        style={styles.toolRowCard}
        onPress={() => navigation.navigate("ProfileScreen")}
      >
        <View style={[styles.toolIconWrap, { backgroundColor: "#EFF6FF" }]}>
          <Ionicons name="create-outline" size={20} color="#2563EB" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.toolRowTitle}>Edit Profile & Work Experience</Text>
          <Text style={styles.toolRowSub}>
            Update bio, headline, career history & positioning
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
          navigateProtected("CareerHubScreen", "Certificates & Portfolio")
        }
      >
        <View style={[styles.toolIconWrap, { backgroundColor: "#ECFDF5" }]}>
          <Ionicons name="shield-checkmark-outline" size={20} color="#059669" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.toolRowTitle}>Public Portfolio & Certificates</Text>
          <Text style={styles.toolRowSub}>
            Shareable proof across {courses.length} Knowledge City tracks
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
    marginBottom: 20,
  },
  bannerEyebrow: {
    fontSize: 12,
    fontWeight: "700",
    color: "#93C5FD",
    marginBottom: 6,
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
    marginTop: 8,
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
    gap: 10,
    marginTop: 16,
  },
  bannerActionBtn: {
    backgroundColor: "rgba(37, 99, 235, 0.9)",
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  bannerActionBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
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
  filterRow: {
    marginBottom: 16,
  },
  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
  },
  filterBtnActive: {
    backgroundColor: "#2563EB",
  },
  filterBtnText: {
    fontSize: 13,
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
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 17,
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
  toolsList: {
    gap: 10,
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
