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

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color="#0F172A" />
        </TouchableOpacity>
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
    backgroundColor: "#F1F5F9",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 36,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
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
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  tabScroll: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },
  tabPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  tabPillActive: {
    backgroundColor: "#0F172A",
    borderColor: "#0F172A",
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
    paddingBottom: 90,
  },
  bannerStrip: {
    backgroundColor: "#0F172A",
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 14,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  bannerSub: {
    fontSize: 11.5,
    color: "#94A3B8",
    marginTop: 3,
    lineHeight: 16,
  },
});

export default CareerHubScreen;
