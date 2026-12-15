import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Image,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import newCourseArray from "../utils/Constants/newCourseArray";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { authService } from "../redux/configration/auth.service";
import navbarLogo from "../utils/Constants/navbarLogo";
import { computePathwayProgress } from "../utils/Constants/careerPathways";
import { requireAuthAccess } from "../utils/notificationService";
import BottomTabBar, { HomeTabKey } from "../components/home/BottomTabBar";
import HomeDashboardView from "../components/home/HomeDashboardView";
import {
  LearningTabView,
  CareerTabView,
  ProfileTabView,
} from "../components/home/HomeTabViews";

const DRAWER_WIDTH = 286;

const HomeScreen: React.FC<any> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<any>(null);
  const [activeTab, setActiveTab] = useState<HomeTabKey>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const user = useSelector((state: RootState) => state.user);
  const allCourses = useSelector((state: RootState) => state.courses);

  const activeChallenge = {
    id: "1",
    title: "Water Supply Crisis",
    urgency: "High",
    category: "Infrastructure",
    duration: "30–45 mins",
    difficulty: "Hard",
    shortDescription:
      "A growing city is facing severe water shortages due to climate change and aging infrastructure.",
    context:
      "Reservoir levels are critically low, pipe leakages are frequent, and population growth is putting pressure on limited resources.",
    objective:
      "Design a sustainable water distribution strategy that balances demand, cost, and long-term resilience.",
    skills: [
      "Critical Thinking",
      "Systems Design",
      "Resource Management",
      "Basic Programming Logic",
    ],
    learningOutcomes: {
      gameMode: [
        "Understand trade-offs in public policy decisions",
        "Learn how short-term actions affect long-term sustainability",
        "Practice decision-making under constraints",
      ],
      codingMode: [
        "Learn JavaScript variables and objects",
        "Understand conditional logic (if/else)",
        "Simulate real-world systems using code",
      ],
    },
    modes: ["GAME", "CODE"],
    gameplay: {
      initialState: {
        budget: 100,
        publicTrust: 70,
        sustainability: 50,
        waterReserve: 40,
        populationSatisfaction: 65,
      },
      metricsExplanation: {
        budget: "Funds available for city projects",
        publicTrust: "How much citizens trust leadership",
        sustainability: "Long-term water system health",
        waterReserve: "Remaining usable water supply",
        populationSatisfaction: "Daily quality of life",
      },
      winConditions: {
        sustainability: 75,
        publicTrust: 60,
        waterReserve: 50,
      },
      failConditions: {
        budget: 0,
        publicTrust: 20,
        waterReserve: 10,
      },
      decisions: [
        {
          id: "decision-1",
          phase: "Early Crisis",
          prompt:
            "Water levels have dropped to critical levels. What is your first move?",
          options: [
            {
              id: "option-1",
              label: "Introduce immediate water rationing",
              impact: {
                budget: +10,
                publicTrust: -15,
                sustainability: +10,
                waterReserve: +5,
                populationSatisfaction: -10,
              },
              feedback: "Rationing slows water loss but frustrates citizens.",
            },
            {
              id: "option-2",
              label: "Repair leaking pipelines",
              impact: {
                budget: -30,
                publicTrust: +10,
                sustainability: +20,
                waterReserve: +10,
              },
              feedback:
                "Infrastructure repair improves efficiency but is costly.",
            },
          ],
        },
        {
          id: "decision-2",
          phase: "Public Response",
          prompt:
            "Public protests arise due to restrictions. How do you respond?",
          options: [
            {
              id: "option-3",
              label: "Launch a public education campaign",
              impact: {
                budget: -10,
                publicTrust: +20,
                populationSatisfaction: +10,
              },
              feedback: "Transparency builds trust and calms the population.",
            },
            {
              id: "option-4",
              label: "Increase enforcement and penalties",
              impact: {
                publicTrust: -25,
                sustainability: +5,
                populationSatisfaction: -20,
              },
              feedback:
                "Strict enforcement protects resources but damages morale.",
            },
          ],
        },
      ],
    },
    codingMode: {
      targetAudience: "Beginner",
      language: "JavaScript",
      narrative:
        "Instead of making decisions directly, you will write simple JavaScript code to control the city’s water system.",
      conceptsTaught: ["Variables", "Objects", "Functions", "Conditional Logic"],
      initialCodeState: `
      let city = {
        budget: 100,
        publicTrust: 70,
        sustainability: 50,
        waterReserve: 40
      };
      `,
      tasks: [
        {
          id: "code-task-1",
          title: "Control Water Rationing",
          lesson: "Variables store data that can change over time.",
          instruction:
            "Write a function that applies water rationing and updates the city's stats.",
          starterCode: `
      function applyRationing(city) {
        // Your code here
      }
      `,
          expectedLogic:
            "If rationing is applied, increase sustainability and waterReserve, but decrease publicTrust.",
          solutionHint: "Use city.propertyName += value",
          sampleSolution: `
      function applyRationing(city) {
        city.sustainability += 10;
        city.waterReserve += 5;
        city.publicTrust -= 15;
      }
      `,
        },
        {
          id: "code-task-2",
          title: "Check Win or Fail Conditions",
          lesson: "Conditional statements allow programs to make decisions.",
          instruction:
            "Write a function that checks if the city has won or failed.",
          starterCode: `
      function checkCityStatus(city) {
        // return "WIN", "FAIL", or "CONTINUE"
      }
      `,
          expectedLogic: "Use if/else conditions to compare values.",
          sampleSolution: `
      function checkCityStatus(city) {
        if (city.waterReserve <= 10 || city.publicTrust <= 20) {
          return "FAIL";
        }
      
        if (city.sustainability >= 75 && city.publicTrust >= 60) {
          return "WIN";
        }
      
        return "CONTINUE";
      }
      `,
        },
      ],
      completionReward: {
        unlockedSkill: "JavaScript Basics",
        badge: "First Code Simulation",
      },
    },
    completion: {
      reflectionPrompt:
        "Which decision or line of code had the biggest impact on the city’s future?",
      rewards: {
        xp: 500,
        badges: ["Crisis Thinker", "Logic Builder"],
      },
    },
  };

  useEffect(() => {
    if (allCourses.length === 0) {
      const fetchCourses = async () => {
        await authService.pullCoursesFromFirebase();
      };
      fetchCourses();
    }
  }, []);

  const openMenu = () => {
    setIsMenuOpen(true);
    Animated.timing(menuAnim, {
      toValue: 0,
      duration: 240,
      useNativeDriver: true,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(menuAnim, {
      toValue: -DRAWER_WIDTH,
      duration: 220,
      useNativeDriver: true,
    }).start(() => setIsMenuOpen(false));
  };

  const isAuthenticated = Boolean(user?.isLoggedIn);
  const isMentor = isAuthenticated && user?.userType === "mentor";
  const topCourses =
    allCourses && allCourses.length > 0 ? allCourses : newCourseArray;
  const pathwaySummary = computePathwayProgress(user, topCourses);
  const unreadNotificationsCount = (user?.notifications || []).filter(
    (n: any) => !n.isRead
  ).length;

  const userInitials = (() => {
    if (!isAuthenticated) return "KC";
    const f = (user.firstName || "").trim();
    const l = (user.lastName || "").trim();
    if (f || l) return `${f.charAt(0)}${l.charAt(0)}`.toUpperCase();
    return (user.initials || "KC").toUpperCase().slice(0, 2);
  })();

  const navigateProtected = (
    screen: string,
    featureLabel: string,
    params?: Record<string, any>
  ) => {
    if (!requireAuthAccess(navigation, isAuthenticated, featureLabel)) {
      return;
    }
    navigation.navigate(screen, params);
  };

  const handleSelectTab = (tab: HomeTabKey) => {
    setActiveTab(tab);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  const headerTitle =
    activeTab === "home"
      ? "Knowledge City"
      : activeTab === "learning"
      ? "Learning"
      : activeTab === "career"
      ? "Career"
      : "Profile";

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      {/* Overlay */}
      {isMenuOpen && (
        <TouchableOpacity
          activeOpacity={1}
          style={styles.overlay}
          onPress={closeMenu}
        />
      )}

      {/* Side Drawer Menu */}
      <Animated.View
        style={[
          styles.sideMenu,
          { paddingTop: Math.max(insets.top, 12) + 28 },
          { transform: [{ translateX: menuAnim }] },
        ]}
      >
        {/* DRAWER PROFILE HEADER */}
        <View style={styles.drawerHeaderCard}>
          <TouchableOpacity
            style={styles.drawerProfileRow}
            onPress={() => {
              closeMenu();
              navigation.navigate("ProfileScreen");
            }}
          >
            <View style={styles.profileAvatar}>
              <Text style={styles.profileInitial}>{userInitials}</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.profileName} numberOfLines={1}>
                {isAuthenticated && user.firstName
                  ? `${user.firstName} ${user.lastName}`
                  : "Guest Visitor"}
              </Text>
              <Text style={styles.profileSub} numberOfLines={1}>
                {isAuthenticated
                  ? `${isMentor ? "Verified Mentor" : "Member"} · ${pathwaySummary.rank.title}`
                  : "Sign in to unlock all features"}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={closeMenu} style={styles.drawerCloseBtn}>
            <Ionicons name="close" size={18} color="#CBD5E1" />
          </TouchableOpacity>
        </View>

        {/* SCROLLABLE DRAWER NAVIGATION */}
        <ScrollView
          style={styles.menuScroll}
          contentContainerStyle={styles.menuScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.menuSectionLabel}>CAREER & GROWTH</Text>

          <TouchableOpacity
            onPress={() => {
              closeMenu();
              navigateProtected("PathwayScreen", "My Pathway");
            }}
            style={styles.menuItem}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#EFF6FF" }]}>
              <Ionicons name="trending-up-outline" size={18} color="#2563EB" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={styles.menuText}>My Pathway</Text>
              <Text style={styles.menuHint}>
                {pathwaySummary.profile.targetYears}-Year Roadmap ·{" "}
                {pathwaySummary.readinessPct}%
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              closeMenu();
              navigateProtected("CareerHubScreen", "Career Growth Hub");
            }}
            style={[styles.menuItem, styles.menuItemFeatured]}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#DBEAFE" }]}>
              <Ionicons name="rocket-outline" size={18} color="#1D4ED8" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={[styles.menuText, { color: "#1E3A8A" }]}>
                Career Growth Hub
              </Text>
              <Text style={styles.menuHint}>
                Labs, Mentors, Portfolio & Badges
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#2563EB" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              closeMenu();
              navigateProtected("CityMapPage", "Career Map");
            }}
            style={styles.menuItem}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#ECFDF5" }]}>
              <Ionicons name="map-outline" size={18} color="#059669" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={styles.menuText}>Career Map</Text>
              <Text style={styles.menuHint}>Interactive Year Districts</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>

          <Text style={styles.menuSectionLabel}>LEARNING STUDIO</Text>

          <TouchableOpacity
            onPress={() => {
              closeMenu();
              Linking.openURL("https://backpack-edu.com/events").catch(
                () => {}
              );
            }}
            style={styles.menuItem}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#FEF2F2" }]}>
              <Ionicons name="radio-outline" size={18} color="#DC2626" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={styles.menuText}>Go Live on Backpack</Text>
              <Text style={styles.menuHint}>
                Screen Share, Talks & Live Video
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              closeMenu();
              navigateProtected("CoursesCentralPage", "Courses");
            }}
            style={styles.menuItem}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#F5F3FF" }]}>
              <Ionicons name="book-outline" size={18} color="#7C3AED" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={styles.menuText}>Courses</Text>
              <Text style={styles.menuHint}>
                {topCourses.length} Structured Courses
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              navigateProtected("ChallengeCentralPage", "Challenges");
            }}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#FFF7ED" }]}>
              <Ionicons name="flash-outline" size={18} color="#EA580C" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={styles.menuText}>Challenges</Text>
              <Text style={styles.menuHint}>Real-World Simulations</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              navigateProtected("ReflectionsCentralPage", "Reflections");
            }}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#FEF3C7" }]}>
              <Ionicons name="create-outline" size={18} color="#D97706" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={styles.menuText}>Reflections</Text>
              <Text style={styles.menuHint}>Timed Mastery Tests</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>

          <Text style={styles.menuSectionLabel}>ACCOUNT & MENTORSHIP</Text>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              navigateProtected("NotificationsScreen", "Notifications");
            }}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#FEF2F2" }]}>
              <Ionicons name="notifications-outline" size={18} color="#DC2626" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={styles.menuText}>Notifications</Text>
              <Text style={styles.menuHint}>In-App & Push Alerts</Text>
            </View>
            {isAuthenticated && unreadNotificationsCount > 0 ? (
              <View style={styles.menuCountBadge}>
                <Text style={styles.menuCountBadgeText}>
                  {unreadNotificationsCount}
                </Text>
              </View>
            ) : (
              <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              navigateProtected(
                isMentor ? "CreateCoursePage" : "BecomeMentorScreen",
                isMentor ? "Mentor Studio" : "Become a Mentor"
              );
            }}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#ECFEFF" }]}>
              <Ionicons name="bulb-outline" size={18} color="#0891B2" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={styles.menuText}>
                {isMentor ? "Mentor Studio" : "Become a Mentor"}
              </Text>
              <Text style={styles.menuHint}>
                {isMentor
                  ? "Create & Monetize Courses"
                  : "Earn 85% Revenue Share"}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              navigation.navigate("ProfileScreen");
            }}
          >
            <View style={[styles.menuIconWrap, { backgroundColor: "#F1F5F9" }]}>
              <Ionicons name="person-outline" size={18} color="#334155" />
            </View>
            <View style={styles.menuLabelWrap}>
              <Text style={styles.menuText}>My Profile</Text>
              <Text style={styles.menuHint}>Work Experience & Portfolio</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
          </TouchableOpacity>
        </ScrollView>

        {/* STICKY BOTTOM AUTH / LOGOUT */}
        {isAuthenticated ? (
          <TouchableOpacity
            style={styles.logoutItem}
            onPress={async () => {
              await authService.handleUserSignout();
              closeMenu();
            }}
          >
            <Ionicons name="log-out-outline" size={19} color="#DC2626" />
            <Text style={[styles.logoutText, { color: "#DC2626" }]}>
              Sign Out
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.loginDrawerBtn}
            onPress={() => {
              closeMenu();
              navigation.navigate("LoginScreen");
            }}
          >
            <Ionicons name="log-in-outline" size={18} color="#FFFFFF" />
            <Text style={styles.loginDrawerBtnText}>Sign In / Sign Up</Text>
          </TouchableOpacity>
        )}
      </Animated.View>

      {/* HEADER (Centered Logo + Brand Title + Notifications Bell) */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={openMenu}
          style={styles.menuBtn}
          accessibilityLabel="Open navigation menu"
        >
          <Ionicons name="menu" size={26} color="#0F172A" />
        </TouchableOpacity>

        <View style={styles.brandHeader}>
          <Image
            source={navbarLogo}
            style={styles.headerLogo}
            resizeMode="contain"
          />
          <Text style={styles.appTitle}>{headerTitle}</Text>
        </View>

        <TouchableOpacity
          style={styles.avatar}
          accessibilityLabel="Notifications"
          onPress={() =>
            navigateProtected("NotificationsScreen", "Notifications")
          }
        >
          <Ionicons name="notifications-outline" size={21} color="#0F172A" />
          {isAuthenticated && unreadNotificationsCount > 0 && (
            <View style={styles.headerUnreadBadge}>
              <Text style={styles.headerUnreadText}>
                {unreadNotificationsCount > 9 ? "9+" : unreadNotificationsCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* ACTIVE TAB CONTENT */}
      <ScrollView
        ref={scrollRef}
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "home" && (
          <HomeDashboardView
            user={user}
            topCourses={topCourses}
            pathwaySummary={pathwaySummary}
            activeChallenge={activeChallenge}
            isAuthenticated={isAuthenticated}
            isMentor={isMentor}
            navigation={navigation}
            navigateProtected={navigateProtected}
          />
        )}

        {activeTab === "learning" && (
          <LearningTabView
            user={user}
            courses={topCourses}
            pathwaySummary={pathwaySummary}
            isAuthenticated={isAuthenticated}
            isMentor={isMentor}
            unreadNotificationsCount={unreadNotificationsCount}
            navigation={navigation}
            navigateProtected={navigateProtected}
          />
        )}

        {activeTab === "career" && (
          <CareerTabView
            user={user}
            courses={topCourses}
            pathwaySummary={pathwaySummary}
            isAuthenticated={isAuthenticated}
            isMentor={isMentor}
            unreadNotificationsCount={unreadNotificationsCount}
            navigation={navigation}
            navigateProtected={navigateProtected}
          />
        )}

        {activeTab === "profile" && (
          <ProfileTabView
            user={user}
            courses={topCourses}
            pathwaySummary={pathwaySummary}
            isAuthenticated={isAuthenticated}
            isMentor={isMentor}
            unreadNotificationsCount={unreadNotificationsCount}
            navigation={navigation}
            navigateProtected={navigateProtected}
          />
        )}
      </ScrollView>

      {/* FLOATING 4-TAB PRIMARY BOTTOM NAVIGATION (20px outer padding) */}
      <BottomTabBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        user={user}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingTop: 6,
    paddingBottom: 124,
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 36,
    paddingBottom: 12,
    backgroundColor: "#F8FAFC",
  },
  menuBtn: {
    width: 40,
    height: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  brandHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  headerLogo: {
    width: 36,
    height: 36,
  },
  appTitle: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "900",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  headerUnreadBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: "#EF4444",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: "#FFFFFF",
  },
  headerUnreadText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
  },

  /* Side Drawer */
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
    zIndex: 80,
  },
  sideMenu: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: "#FFFFFF",
    paddingBottom: 20,
    zIndex: 100,
    elevation: 14,
    shadowColor: "#0F172A",
    shadowOpacity: 0.18,
    shadowOffset: { width: 4, height: 0 },
    shadowRadius: 16,
  },
  drawerHeaderCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F172A",
    marginHorizontal: 14,
    marginBottom: 10,
    padding: 13,
    borderRadius: 16,
    gap: 8,
  },
  drawerProfileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    flex: 1,
  },
  drawerCloseBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  profileAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  profileInitial: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },
  profileName: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  profileSub: {
    fontSize: 11,
    fontWeight: "600",
    color: "#93C5FD",
    marginTop: 2,
  },
  menuScroll: {
    flex: 1,
  },
  menuScrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 16,
  },
  menuSectionLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.9,
    color: "#94A3B8",
    marginTop: 12,
    marginBottom: 7,
    marginLeft: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 11,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  menuItemFeatured: {
    backgroundColor: "#F8FAFF",
    borderColor: "#BFDBFE",
  },
  menuIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabelWrap: {
    flex: 1,
  },
  menuText: {
    fontSize: 13.5,
    fontWeight: "800",
    color: "#0F172A",
  },
  menuHint: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 1,
  },
  menuCountBadge: {
    backgroundColor: "#EF4444",
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  menuCountBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
  logoutItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 14,
    marginTop: 6,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  logoutText: {
    fontSize: 13.5,
    fontWeight: "800",
  },
  loginDrawerBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 14,
    marginTop: 6,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#2563EB",
  },
  loginDrawerBtnText: {
    color: "#FFFFFF",
    fontSize: 13.5,
    fontWeight: "800",
  },
});
