import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAppSelector } from "../redux/hooks";
import {
  CapstoneProjectsPanel,
  DiagnosticPlacementCard,
  DigitalCertificatesVault,
  InteractiveCodingSandbox,
  JobGapMatcherPanel,
  MentorAnalyticsWallet,
  MentorOfficeHoursSection,
  PublicPortfolioCard,
  QuarterlyCheckInPanel,
  StudyCohortsPanel,
} from "../components/career";
import { Course } from "../utils/TypesAndInterface/TypesAndInterface";
import { computePathwayProgress } from "../utils/Constants/careerPathways";
import BackButton from "../components/common/BackButton";

export type CareerHubTab =
  | "growth"
  | "labs"
  | "community"
  | "credentials"
  | "wallet";

const TABS: {
  id: CareerHubTab;
  label: string;
  icon: string;
  subtitle: string;
}[] = [
  {
    id: "growth",
    label: "Growth & Fit",
    icon: "analytics-outline",
    subtitle: "Diagnostic Skill Radar · 90-Day Promotion Rubric · Job Gap Matcher",
  },
  {
    id: "labs",
    label: "Labs & Capstones",
    icon: "terminal-outline",
    subtitle: "Automated JS Coding Sandbox · Real-World Graded Capstones",
  },
  {
    id: "community",
    label: "Mentors & Guilds",
    icon: "people-outline",
    subtitle: "1-on-1 Mentor Office Hours · Weekly Accountability Cohorts",
  },
  {
    id: "credentials",
    label: "Portfolio & Badges",
    icon: "ribbon-outline",
    subtitle: "Public Recruiter Portfolio · Verifiable Digital Certificates",
  },
  {
    id: "wallet",
    label: "Mentor Economy",
    icon: "wallet-outline",
    subtitle: "Course Analytics · Completion Funnels · 85% Net Payout Wallet",
  },
];

const CareerHubScreen: React.FC<any> = ({ navigation, route }) => {
  const user = useAppSelector((state) => state.user);
  const allCourses = useAppSelector((state) => state.courses);
  const initialTab: CareerHubTab = route?.params?.initialTab || "growth";

  const [activeTab, setActiveTab] = useState<CareerHubTab>(initialTab);

  useEffect(() => {
    if (route?.params?.initialTab) {
      setActiveTab(route.params.initialTab);
    }
  }, [route?.params?.initialTab]);

  const pathway = computePathwayProgress(user, allCourses);
  const activeTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];

  const handleOpenCourse = (course: Course) => {
    navigation.navigate("CourseDescription", { course });
  };

  if (!user?.isLoggedIn) {
    return (
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        <View style={styles.header}>
          <BackButton onPress={() => navigation.goBack()} />
          <View style={{ flex: 1 }}>
            <Text style={styles.headerEyebrow}>KNOWLEDGE CITY ECOSYSTEM</Text>
            <Text style={styles.headerTitle}>Career Growth Hub</Text>
          </View>
        </View>
        <View style={styles.gateCard}>
          <View style={styles.gateIconWrap}>
            <Ionicons name="lock-closed-outline" size={28} color="#2563EB" />
          </View>
          <Text style={styles.gateTitle}>Sign In to Access Career Growth Hub</Text>
          <Text style={styles.gateSub}>
            Log in to use the Skill Radar Diagnostic, Coding Sandbox, Capstones, Mentor Office Hours, and Digital Certificates.
          </Text>
          <TouchableOpacity
            style={styles.gateBtn}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text style={styles.gateBtnText}>Sign In / Sign Up →</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Header */}
      <View style={styles.header}>
        <BackButton onPress={() => navigation.goBack()} />
        <View style={{ flex: 1 }}>
          <Text style={styles.headerEyebrow}>KNOWLEDGE CITY ECOSYSTEM</Text>
          <Text style={styles.headerTitle}>Career Growth Hub</Text>
        </View>
        <TouchableOpacity
          style={styles.roadmapChip}
          onPress={() => navigation.navigate("PathwayScreen")}
        >
          <Ionicons name="compass-outline" size={14} color="#1D4ED8" />
          <Text style={styles.roadmapChipText}>{pathway.readinessPct}%</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Tab Bar */}
      <View style={styles.tabBarWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScroll}
        >
          {TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <TouchableOpacity
                key={tab.id}
                style={[styles.tabPill, active && styles.tabPillActive]}
                onPress={() => setActiveTab(tab.id)}
              >
                <Ionicons
                  name={tab.icon as any}
                  size={15}
                  color={active ? "#FFFFFF" : "#475569"}
                />
                <Text
                  style={[
                    styles.tabPillText,
                    active && styles.tabPillTextActive,
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Tab Body */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bannerStrip}>
          <Text style={styles.bannerTitle}>{activeTabMeta.label}</Text>
          <Text style={styles.bannerSub}>{activeTabMeta.subtitle}</Text>
        </View>

        {activeTab === "growth" && (
          <>
            <DiagnosticPlacementCard
              onOpenPathway={() => navigation.navigate("PathwayScreen")}
            />
            <QuarterlyCheckInPanel />
            <JobGapMatcherPanel onOpenCourse={handleOpenCourse} />
          </>
        )}

        {activeTab === "labs" && (
          <>
            <InteractiveCodingSandbox />
            <CapstoneProjectsPanel />
          </>
        )}

        {activeTab === "community" && (
          <>
            <MentorOfficeHoursSection />
            <StudyCohortsPanel />
          </>
        )}

        {activeTab === "credentials" && (
          <>
            <PublicPortfolioCard />
            <DigitalCertificatesVault />
          </>
        )}

        {activeTab === "wallet" && (
          <MentorAnalyticsWallet
            onOpenBecomeMentor={() => navigation.navigate("BecomeMentorScreen")}
            onOpenCreateCourse={() => navigation.navigate("CreateCoursePage")}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 36,
    paddingBottom: 12,
    backgroundColor: "#F8FAFC",
  },
  gateCard: {
    margin: 16,
    marginTop: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 26,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  gateIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  gateTitle: { fontSize: 18, fontWeight: "900", color: "#0F172A", textAlign: "center" },
  gateSub: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 18,
    lineHeight: 19,
  },
  gateBtn: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 12,
  },
  gateBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14 },
  headerEyebrow: {
    fontSize: 10,
    fontWeight: "800",
    color: "#2563EB",
    letterSpacing: 0.8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
  },
  roadmapChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  roadmapChipText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#1D4ED8",
  },
  tabBarWrap: {
    backgroundColor: "#F8FAFC",
  },
  tabScroll: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  tabPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  tabPillActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  tabPillText: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#334155",
  },
  tabPillTextActive: {
    color: "#FFFFFF",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 10,
    paddingBottom: 90,
  },
  bannerStrip: {
    backgroundColor: "#0F172A",
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 15,
    marginBottom: 16,
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  bannerSub: {
    fontSize: 12,
    color: "#CBD5E1",
    marginTop: 4,
    lineHeight: 17,
  },
});

export default CareerHubScreen;
