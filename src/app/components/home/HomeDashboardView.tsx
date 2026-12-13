import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { UserType } from "../../utils/TypesAndInterface/TypesAndInterface";
import {
  MENTOR_DIRECTORY,
  STUDY_COHORTS,
} from "../../utils/Constants/careerSuiteData";

interface HomeDashboardViewProps {
  user: UserType;
  topCourses: any[];
  pathwaySummary: any;
  activeChallenge: any;
  isAuthenticated: boolean;
  isMentor: boolean;
  navigation: any;
  navigateProtected: (
    screen: string,
    featureLabel: string,
    params?: Record<string, any>
  ) => void;
}

const getTimeGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

const getInitials = (user: UserType): string => {
  const f = (user?.firstName || "").trim();
  const l = (user?.lastName || "").trim();
  if (f || l) return `${f.charAt(0)}${l.charAt(0)}`.toUpperCase();
  return (user?.initials || "KC").toUpperCase().slice(0, 2);
};

const WEEK_DAYS = ["M", "T", "W", "T", "F", "S", "S"];

const HomeDashboardView: React.FC<HomeDashboardViewProps> = ({
  user,
  topCourses,
  pathwaySummary,
  activeChallenge,
  isAuthenticated,
  isMentor,
  navigation,
  navigateProtected,
}) => {
  const [courseFilter, setCourseFilter] = useState<string>("All");
  const filterOptions = ["All", "Engineering", "Design & Data", "Cloud & Security"];

  const completedModulesMap = user?.completedModules || {};
  const totalCompletedModules = Object.values(completedModulesMap).reduce(
    (sum: number, mods: any) => sum + (Array.isArray(mods) ? mods.length : 0),
    0
  );

  // Determine the best course to continue or start next
  const recommendedCourse = useMemo(() => {
    if (!topCourses || topCourses.length === 0) return null;
    if (isAuthenticated) {
      const inProgress = topCourses.find((c) => {
        const done = (completedModulesMap[c.id] || []).length;
        return done > 0 && done < (c.modules?.length || 0);
      });
      if (inProgress) return inProgress;
      const firstUnfinished = topCourses.find((c) => {
        const done = (completedModulesMap[c.id] || []).length;
        return done < (c.modules?.length || 0);
      });
      if (firstUnfinished) return firstUnfinished;
    }
    return topCourses[0];
  }, [topCourses, completedModulesMap, isAuthenticated]);

  const filteredCourses = useMemo(() => {
    if (courseFilter === "All") return topCourses;
    return topCourses.filter((c) => {
      const haystack = `${c.title} ${c.description} ${(c.pathwayTracks || []).join(" ")}`.toLowerCase();
      if (courseFilter === "Engineering") {
        return (
          haystack.includes("html") ||
          haystack.includes("javascript") ||
          haystack.includes("python") ||
          haystack.includes("backend") ||
          haystack.includes("frontend")
        );
      }
      if (courseFilter === "Design & Data") {
        return (
          haystack.includes("ui/ux") ||
          haystack.includes("design") ||
          haystack.includes("data") ||
          haystack.includes("sql") ||
          haystack.includes("critical")
        );
      }
      if (courseFilter === "Cloud & Security") {
        return (
          haystack.includes("cloud") ||
          haystack.includes("devops") ||
          haystack.includes("cyber") ||
          haystack.includes("security")
        );
      }
      return true;
    });
  }, [topCourses, courseFilter]);

  const jsDay = new Date().getDay(); // 0=Sun..6=Sat
  const todayIndex = jsDay === 0 ? 6 : jsDay - 1;
  const activeDaysCount = isAuthenticated
    ? Math.min(todayIndex + 1, Math.max(1, totalCompletedModules > 0 ? todayIndex + 1 : 1))
    : 0;

  const initials = getInitials(user);

  const renderCourseCard = ({ item }: { item: any }) => {
    const isPaid = typeof item.price === "number" && item.price > 0;
    const totalMods = item.modules?.length || 0;
    const doneMods = (completedModulesMap[item.id] || []).length;
    const pct =
      totalMods > 0 ? Math.min(100, Math.round((doneMods / totalMods) * 100)) : 0;

    return (
      <TouchableOpacity
        activeOpacity={0.88}
        style={styles.courseCard}
        onPress={() =>
          navigateProtected("CourseDescription", item.title, { course: item })
        }
      >
        <View
          style={[
            styles.courseAccentHeader,
            { backgroundColor: item.color || "#DBEAFE" },
          ]}
        >
          <Text style={styles.courseHeaderMeta} numberOfLines={1}>
            {item.level} · {isPaid ? `$${item.price.toFixed(2)}` : "Free"}
          </Text>
          <Text style={styles.courseCardTitle} numberOfLines={1}>
            {item.title}
          </Text>
        </View>

        <View style={styles.courseCardBody}>
          <Text style={styles.courseDescription} numberOfLines={2}>
            {item.description}
          </Text>

          <Text style={styles.courseMetaLine}>
            {totalMods} Modules · {item.estimatedTime}
          </Text>

          {isAuthenticated && doneMods > 0 ? (
            <View style={styles.courseProgressWrap}>
              <View style={styles.courseProgressBg}>
                <View
                  style={[
                    styles.courseProgressFill,
                    { width: `${pct}%` as any },
                  ]}
                />
              </View>
              <Text style={styles.courseProgressText}>{pct}%</Text>
            </View>
          ) : (
            item.outcomes &&
            item.outcomes.length > 0 && (
              <Text style={styles.courseOutcomeSingle} numberOfLines={1}>
                {item.outcomes[0]}
              </Text>
            )
          )}

          <View style={styles.courseFooterRow}>
            <Text style={styles.courseActionLink}>
              {!isAuthenticated
                ? "Sign In to Start"
                : doneMods > 0
                ? "Continue Course"
                : isPaid
                ? `Enroll · $${item.price.toFixed(2)}`
                : "Start Learning"}
            </Text>
            <Ionicons name="arrow-forward" size={14} color="#2563EB" />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View>
      {/* 1. FLAGSHIP PERSONAL COMMAND HERO */}
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroGreeting}>
              {isAuthenticated
                ? `${getTimeGreeting()} · ${isMentor ? "Verified Mentor" : pathwaySummary.rank.title}`
                : "Knowledge City Career Academy"}
            </Text>
            <Text style={styles.heroName} numberOfLines={2}>
              {isAuthenticated && user.firstName
                ? `${user.firstName} ${user.lastName}`
                : "Grow from Learner to Verified Mentor"}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.heroAvatarBtn}
            onPress={() =>
              isAuthenticated
                ? navigation.navigate("ProfileScreen")
                : navigation.navigate("LoginScreen")
            }
          >
            {isAuthenticated ? (
              <Text style={styles.heroAvatarText}>{initials}</Text>
            ) : (
              <Ionicons name="person-add-outline" size={20} color="#FFFFFF" />
            )}
          </TouchableOpacity>
        </View>

        <Text style={styles.heroSubtitle}>
          {isAuthenticated
            ? isMentor
              ? "Publish courses, coach members in 1-on-1 sessions, and scale your impact."
              : `On track for ${pathwaySummary.profile.targetRoleTitle} in ${pathwaySummary.profile.targetYears} years.`
            : "Structured 3-year career pathways, 8 hands-on tech courses, live challenges, and verified industry mentors."}
        </Text>

        {/* INLINE METRICS ROW (Clean unboxed hairline layout) */}
        <View style={styles.heroMetricsRow}>
          <View style={styles.heroMetricItem}>
            <Text style={styles.heroMetricValue}>
              {isAuthenticated ? `${pathwaySummary.readinessPct}%` : `${topCourses.length}`}
            </Text>
            <Text style={styles.heroMetricLabel}>
              {isAuthenticated ? "Pathway Ready" : "Tech Courses"}
            </Text>
          </View>

          <View style={styles.heroMetricDivider} />

          <View style={styles.heroMetricItem}>
            <Text style={styles.heroMetricValue}>
              {isAuthenticated ? totalCompletedModules : `${MENTOR_DIRECTORY.length}+`}
            </Text>
            <Text style={styles.heroMetricLabel}>
              {isAuthenticated ? "Modules Done" : "Pro Mentors"}
            </Text>
          </View>

          <View style={styles.heroMetricDivider} />

          <View style={styles.heroMetricItem}>
            <Text style={styles.heroMetricValue}>
              {isAuthenticated
                ? `${(user.passedTests || []).filter((t) => t.percentage >= 70).length}`
                : "3-Yr"}
            </Text>
            <Text style={styles.heroMetricLabel}>
              {isAuthenticated ? "Tests Passed" : "Roadmaps"}
            </Text>
          </View>
        </View>

        {/* PRIMARY HERO CTA */}
        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.heroPrimaryBtn}
          onPress={() => {
            if (!isAuthenticated) {
              navigation.navigate("LoginScreen");
              return;
            }
            if (recommendedCourse) {
              navigateProtected("CourseDescription", recommendedCourse.title, {
                course: recommendedCourse,
              });
            } else {
              navigateProtected("PathwayScreen", "My Pathway");
            }
          }}
        >
          <Text style={styles.heroPrimaryBtnText} numberOfLines={1}>
            {!isAuthenticated
              ? "Sign In to Start Your Journey"
              : recommendedCourse
              ? `Continue: ${recommendedCourse.title}`
              : "Open Your Career Pathway"}
          </Text>
          <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* 2. WEEKLY LEARNING MOMENTUM & NEXT STEP */}
      <View style={styles.momentumCard}>
        <View style={styles.momentumHeader}>
          <View>
            <Text style={styles.momentumTitle}>Weekly Learning Momentum</Text>
            <Text style={styles.momentumSub}>
              {isAuthenticated
                ? `${activeDaysCount} of 7 active study days this week`
                : "Sign in to build a daily study streak"}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              navigateProtected("CareerHubScreen", "Career Growth Hub")
            }
          >
            <Text style={styles.linkText}>Growth Hub</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.weekRow}>
          {WEEK_DAYS.map((dayLabel, idx) => {
            const isToday = idx === todayIndex;
            const isDone = isAuthenticated && idx < activeDaysCount && !isToday;
            return (
              <View key={`${dayLabel}-${idx}`} style={styles.dayCol}>
                <View
                  style={[
                    styles.dayCircle,
                    isToday && styles.dayCircleToday,
                    isDone && styles.dayCircleDone,
                  ]}
                >
                  {isDone ? (
                    <Ionicons name="checkmark" size={14} color="#2563EB" />
                  ) : (
                    <Text
                      style={[
                        styles.dayText,
                        isToday && styles.dayTextToday,
                      ]}
                    >
                      {dayLabel}
                    </Text>
                  )}
                </View>
                <Text
                  style={[
                    styles.daySubLabel,
                    isToday && styles.daySubLabelToday,
                  ]}
                >
                  {isToday ? "Today" : dayLabel}
                </Text>
              </View>
            );
          })}
        </View>

        {/* NEXT ACTION STRIP */}
        {pathwaySummary.nextMilestone && (
          <TouchableOpacity
            style={styles.nextStepRow}
            onPress={() =>
              navigateProtected("PathwayScreen", "Next Milestone")
            }
          >
            <View style={styles.nextStepIcon}>
              <Ionicons name="flag-outline" size={16} color="#2563EB" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nextStepEyebrow}>Next Pathway Milestone</Text>
              <Text style={styles.nextStepTitle} numberOfLines={1}>
                {pathwaySummary.nextMilestone.title}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </TouchableOpacity>
        )}
      </View>

      {/* 3. QUICK ACCESS STUDIO GRID (2x2) */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Explore Knowledge City</Text>
      </View>

      <View style={styles.studioGrid}>
        <TouchableOpacity
          style={styles.studioCard}
          onPress={() =>
            navigateProtected("PathwayScreen", "3-Year Career Pathway")
          }
        >
          <View style={[styles.studioIconBox, { backgroundColor: "#EFF6FF" }]}>
            <Ionicons name="trending-up-outline" size={20} color="#2563EB" />
          </View>
          <Text style={styles.studioCardTitle}>Career Pathway</Text>
          <Text style={styles.studioCardSub}>
            {pathwaySummary.profile.targetYears}-Year Roadmap · {pathwaySummary.readinessPct}%
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.studioCard}
          onPress={() => navigateProtected("CityMapPage", "Career Map")}
        >
          <View style={[styles.studioIconBox, { backgroundColor: "#ECFDF5" }]}>
            <Ionicons name="map-outline" size={20} color="#059669" />
          </View>
          <Text style={styles.studioCardTitle}>Career Map</Text>
          <Text style={styles.studioCardSub}>Interactive Year Districts</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.studioCard}
          onPress={() =>
            navigateProtected("CareerHubScreen", "Career Growth Hub")
          }
        >
          <View style={[styles.studioIconBox, { backgroundColor: "#F5F3FF" }]}>
            <Ionicons name="rocket-outline" size={20} color="#7C3AED" />
          </View>
          <Text style={styles.studioCardTitle}>Career Hub</Text>
          <Text style={styles.studioCardSub}>Labs, Resume & Reviews</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.studioCard}
          onPress={() =>
            navigateProtected("ReflectionsCentralPage", "Reflections")
          }
        >
          <View style={[styles.studioIconBox, { backgroundColor: "#FFF7ED" }]}>
            <Ionicons name="ribbon-outline" size={20} color="#EA580C" />
          </View>
          <Text style={styles.studioCardTitle}>Reflections</Text>
          <Text style={styles.studioCardSub}>Timed Mastery Quizzes</Text>
        </TouchableOpacity>
      </View>

      {/* 4. STRUCTURED 3-YEAR PATHWAY SPOTLIGHT */}
      <View style={styles.pathwayCard}>
        <View style={styles.pathwayHeaderRow}>
          <Text style={styles.pathwayMetaTop}>
            {pathwaySummary.rank.title} · {pathwaySummary.profile.targetYears}-Year Pathway
          </Text>
          <Text style={styles.pathwayPctLabel}>
            {pathwaySummary.readinessPct}%
          </Text>
        </View>

        <Text style={styles.pathwayRoleHeading}>
          {pathwaySummary.profile.currentRoleTitle} →{" "}
          {pathwaySummary.profile.targetRoleTitle}
        </Text>

        <View style={styles.pathwayBarBg}>
          <View
            style={[
              styles.pathwayBarFill,
              { width: `${pathwaySummary.readinessPct}%` as any },
            ]}
          />
        </View>

        <View style={styles.pathwayActionsRow}>
          <TouchableOpacity
            style={styles.pathwayMainBtn}
            onPress={() =>
              navigateProtected("PathwayScreen", "your Career Pathway")
            }
          >
            <Text style={styles.pathwayMainBtnText}>View Full Roadmap</Text>
            <Ionicons name="arrow-forward" size={14} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.pathwayGhostBtn}
            onPress={() => navigateProtected("CityMapPage", "Career Map")}
          >
            <Text style={styles.pathwayGhostBtnText}>Career Map</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 5. TOP TECH COURSES WITH INTERACTIVE CATEGORY FILTERS */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Tech Field Courses</Text>
        <TouchableOpacity
          onPress={() =>
            navigateProtected("CoursesCentralPage", "All Courses")
          }
        >
          <Text style={styles.linkText}>See All ({topCourses.length})</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
        contentContainerStyle={{ gap: 8, paddingRight: 16 }}
      >
        {filterOptions.map((option) => {
          const isSelected = courseFilter === option;
          return (
            <TouchableOpacity
              key={option}
              style={[
                styles.filterTab,
                isSelected && styles.filterTabActive,
              ]}
              onPress={() => setCourseFilter(option)}
            >
              <Text
                style={[
                  styles.filterTabText,
                  isSelected && styles.filterTabTextActive,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        renderItem={renderCourseCard}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 16, paddingBottom: 6 }}
        style={{ marginBottom: 22 }}
      />

      {/* 6. FEATURED VERIFIED MENTORS SPOTLIGHT */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Learn From Verified Mentors</Text>
        <TouchableOpacity
          onPress={() =>
            navigateProtected("CareerHubScreen", "Mentor Office Hours")
          }
        >
          <Text style={styles.linkText}>Book 1-on-1</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingRight: 16 }}
        style={{ marginBottom: 24 }}
      >
        {MENTOR_DIRECTORY.map((mentor) => (
          <TouchableOpacity
            key={mentor.id}
            activeOpacity={0.86}
            style={styles.mentorCard}
            onPress={() =>
              navigateProtected("CareerHubScreen", "Mentor Office Hours")
            }
          >
            <View style={styles.mentorTop}>
              <View style={styles.mentorAvatar}>
                <Text style={styles.mentorAvatarText}>{mentor.initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.mentorName} numberOfLines={1}>
                  {mentor.name}
                </Text>
                <Text style={styles.mentorRole} numberOfLines={1}>
                  {mentor.title}
                </Text>
                <Text style={styles.mentorCompany} numberOfLines={1}>
                  {mentor.company}
                </Text>
              </View>
            </View>

            <Text style={styles.mentorSpecialty} numberOfLines={2}>
              {mentor.specialties[0]}
            </Text>

            <View style={styles.mentorBottomRow}>
              <Text style={styles.mentorMeta}>
                {mentor.rating.toFixed(1)} ★ · {mentor.sessionsCompleted} sessions
              </Text>
              <Text style={styles.mentorCta}>Book →</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 7. ACTIVE CITY CHALLENGE SPOTLIGHT */}
      <View style={styles.challengeCard}>
        <View style={styles.challengeTopMeta}>
          <Text style={styles.challengeEyebrow}>
            Active Situation Room · {activeChallenge.category} · {activeChallenge.difficulty}
          </Text>
        </View>
        <Text style={styles.challengeTitle}>{activeChallenge.title}</Text>
        <Text style={styles.challengeDesc}>
          {activeChallenge.shortDescription}
        </Text>
        <Text style={styles.challengeModesLine}>
          Game Mode · JavaScript Coding Mode · {activeChallenge.duration}
        </Text>
        <TouchableOpacity
          style={styles.challengeBtn}
          onPress={() =>
            navigateProtected("ChallengeDetailScreen", "Active Challenge", {
              challenge: activeChallenge,
            })
          }
        >
          <Text style={styles.challengeBtnText}>Enter Situation Room</Text>
          <Ionicons name="arrow-forward" size={15} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* 8. ACCOUNTABILITY STUDY GUILDS PULSE */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Active Study Guilds</Text>
        <TouchableOpacity
          onPress={() =>
            navigateProtected("CareerHubScreen", "Accountability Cohorts")
          }
        >
          <Text style={styles.linkText}>Explore All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.guildsWrap}>
        {STUDY_COHORTS.slice(0, 2).map((cohort) => (
          <TouchableOpacity
            key={cohort.id}
            style={styles.guildCard}
            onPress={() =>
              navigateProtected("CareerHubScreen", cohort.name)
            }
          >
            <View style={styles.guildIconWrap}>
              <Ionicons name="people-outline" size={18} color="#2563EB" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.guildTitle} numberOfLines={1}>
                {cohort.name}
              </Text>
              <Text style={styles.guildMeta} numberOfLines={1}>
                {cohort.stageLabel} · {cohort.memberCount} members
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>
        ))}
      </View>

      {/* 9. REFLECTIONS MASTERY & MENTOR INVITATION */}
      <View style={styles.reflectionCard}>
        <Text style={styles.reflectionEyebrow}>
          Timed Reflections · 10-Min Mastery Check
        </Text>
        <Text style={styles.reflectionTitle}>
          Test your skills and earn Mentor credit
        </Text>
        <Text style={styles.reflectionBody}>
          Score 70% or higher on HTML, CSS, JavaScript, and Critical Thinking exams to advance your pathway readiness.
        </Text>
        <TouchableOpacity
          style={styles.reflectionBtn}
          onPress={() =>
            navigateProtected("ReflectionsCentralPage", "Reflections")
          }
        >
          <Text style={styles.reflectionBtnText}>Take a Reflection Test</Text>
          <Ionicons name="arrow-forward" size={15} color="#0F172A" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        activeOpacity={0.88}
        style={styles.mentorBannerCard}
        onPress={() =>
          navigateProtected(
            isMentor ? "CreateCoursePage" : "BecomeMentorScreen",
            isMentor ? "Mentor Studio" : "Become a Mentor"
          )
        }
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.mentorBannerEyebrow}>
            {isMentor ? "Mentor Creator Studio" : "Grand Mentor Pathway"}
          </Text>
          <Text style={styles.mentorBannerTitle}>
            {isMentor
              ? "Create & Monetize Your Next Course"
              : "Become a Knowledge City Mentor"}
          </Text>
          <Text style={styles.mentorBannerSub}>
            {isMentor
              ? "Keep 85% of every sale while guiding emerging engineers."
              : "Every master starts as a learner. Qualify to teach and earn 85% revenue share."}
          </Text>
        </View>
        <View style={styles.mentorBannerArrow}>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default HomeDashboardView;

const styles = StyleSheet.create({
  /* 1. Flagship Hero */
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 24,
    padding: 20,
    marginTop: 4,
    marginBottom: 18,
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  heroGreeting: {
    fontSize: 12,
    fontWeight: "700",
    color: "#93C5FD",
    marginBottom: 4,
  },
  heroName: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
    lineHeight: 28,
  },
  heroAvatarBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.28)",
  },
  heroAvatarText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  heroSubtitle: {
    fontSize: 13.5,
    color: "#CBD5E1",
    lineHeight: 20,
    marginTop: 10,
  },
  heroMetricsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "rgba(148, 163, 184, 0.22)",
  },
  heroMetricItem: {
    flex: 1,
  },
  heroMetricValue: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  heroMetricLabel: {
    fontSize: 11,
    color: "#94A3B8",
    fontWeight: "600",
    marginTop: 2,
  },
  heroMetricDivider: {
    width: 1,
    height: 26,
    backgroundColor: "rgba(148, 163, 184, 0.24)",
    marginHorizontal: 10,
  },
  heroPrimaryBtn: {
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
  heroPrimaryBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    flexShrink: 1,
  },

  /* 2. Weekly Momentum Card */
  momentumCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  momentumHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  momentumTitle: {
    fontSize: 15.5,
    fontWeight: "900",
    color: "#0F172A",
  },
  momentumSub: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  dayCol: {
    alignItems: "center",
    gap: 5,
  },
  dayCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  dayCircleToday: {
    backgroundColor: "#2563EB",
  },
  dayCircleDone: {
    backgroundColor: "#DBEAFE",
  },
  dayText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#475569",
  },
  dayTextToday: {
    color: "#FFFFFF",
  },
  daySubLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#94A3B8",
  },
  daySubLabelToday: {
    color: "#2563EB",
    fontWeight: "800",
  },
  nextStepRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  nextStepIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  nextStepEyebrow: {
    fontSize: 11,
    fontWeight: "700",
    color: "#64748B",
  },
  nextStepTitle: {
    fontSize: 13.5,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 1,
  },

  /* Section Header */
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#0F172A",
  },
  linkText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#2563EB",
  },

  /* 3. Quick Access Studio 2x2 Grid */
  studioGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10,
    marginBottom: 22,
  },
  studioCard: {
    width: "48.5%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  studioIconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  studioCardTitle: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#0F172A",
  },
  studioCardSub: {
    fontSize: 11.5,
    color: "#64748B",
    marginTop: 2,
  },

  /* 4. Pathway Spotlight */
  pathwayCard: {
    backgroundColor: "#EFF6FF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  pathwayHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  pathwayMetaTop: {
    fontSize: 12,
    fontWeight: "800",
    color: "#1D4ED8",
  },
  pathwayPctLabel: {
    fontSize: 14,
    fontWeight: "900",
    color: "#1E3A8A",
  },
  pathwayRoleHeading: {
    fontSize: 16.5,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 12,
  },
  pathwayBarBg: {
    height: 8,
    borderRadius: 999,
    backgroundColor: "#CBD5E1",
    overflow: "hidden",
    marginBottom: 14,
  },
  pathwayBarFill: {
    height: "100%",
    backgroundColor: "#2563EB",
    borderRadius: 999,
  },
  pathwayActionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  pathwayMainBtn: {
    flex: 1,
    backgroundColor: "#2563EB",
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  pathwayMainBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  pathwayGhostBtn: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    justifyContent: "center",
  },
  pathwayGhostBtnText: {
    color: "#1D4ED8",
    fontSize: 13,
    fontWeight: "800",
  },

  /* 5. Course Filter & Cards */
  filterBar: {
    marginBottom: 14,
  },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
  },
  filterTabActive: {
    backgroundColor: "#2563EB",
  },
  filterTabText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#475569",
  },
  filterTabTextActive: {
    color: "#FFFFFF",
  },
  courseCard: {
    width: 248,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    overflow: "hidden",
  },
  courseAccentHeader: {
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  courseHeaderMeta: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#334155",
  },
  courseCardTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 4,
  },
  courseCardBody: {
    padding: 15,
    gap: 8,
  },
  courseDescription: {
    fontSize: 12.5,
    color: "#475569",
    lineHeight: 18,
  },
  courseMetaLine: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
  },
  courseOutcomeSingle: {
    fontSize: 12,
    color: "#334155",
  },
  courseProgressWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  courseProgressBg: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#E2E8F0",
    overflow: "hidden",
  },
  courseProgressFill: {
    height: "100%",
    backgroundColor: "#2563EB",
    borderRadius: 999,
  },
  courseProgressText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#2563EB",
  },
  courseFooterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  courseActionLink: {
    fontSize: 13,
    fontWeight: "800",
    color: "#2563EB",
  },

  /* 6. Mentors Carousel */
  mentorCard: {
    width: 244,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  mentorTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginBottom: 10,
  },
  mentorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
  },
  mentorAvatarText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  mentorName: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#0F172A",
  },
  mentorRole: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
    marginTop: 1,
  },
  mentorCompany: {
    fontSize: 11,
    color: "#64748B",
  },
  mentorSpecialty: {
    fontSize: 12.5,
    color: "#475569",
    lineHeight: 17,
    minHeight: 34,
  },
  mentorBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  mentorMeta: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#475569",
  },
  mentorCta: {
    fontSize: 12.5,
    fontWeight: "800",
    color: "#2563EB",
  },

  /* 7. Active Challenge */
  challengeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },
  challengeTopMeta: {
    marginBottom: 6,
  },
  challengeEyebrow: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2563EB",
  },
  challengeTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: "#0F172A",
  },
  challengeDesc: {
    fontSize: 13.5,
    color: "#475569",
    lineHeight: 20,
    marginTop: 6,
  },
  challengeModesLine: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
    marginTop: 10,
  },
  challengeBtn: {
    marginTop: 14,
    backgroundColor: "#0F172A",
    borderRadius: 13,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  challengeBtnText: {
    color: "#FFFFFF",
    fontSize: 13.5,
    fontWeight: "800",
  },

  /* 8. Study Guilds */
  guildsWrap: {
    gap: 10,
    marginBottom: 22,
  },
  guildCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  guildIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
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

  /* 9. Reflections & Mentor Callout */
  reflectionCard: {
    backgroundColor: "#0F172A",
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  reflectionEyebrow: {
    fontSize: 12,
    fontWeight: "700",
    color: "#93C5FD",
  },
  reflectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 5,
  },
  reflectionBody: {
    fontSize: 13,
    color: "#CBD5E1",
    lineHeight: 19,
    marginTop: 6,
  },
  reflectionBtn: {
    marginTop: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  reflectionBtnText: {
    color: "#0F172A",
    fontSize: 13.5,
    fontWeight: "800",
  },
  mentorBannerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#2563EB",
    borderRadius: 20,
    padding: 18,
    marginBottom: 10,
  },
  mentorBannerEyebrow: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#DBEAFE",
  },
  mentorBannerTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 3,
  },
  mentorBannerSub: {
    fontSize: 12.5,
    color: "#EFF6FF",
    lineHeight: 18,
    marginTop: 4,
  },
  mentorBannerArrow: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
});
