import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { authService } from "../redux/configration/auth.service";
import {
  CareerStageId,
  CareerTrackId,
  Course,
  Module,
} from "../utils/TypesAndInterface/TypesAndInterface";
import {
  CAREER_TRACKS,
  STAGE_LABELS,
} from "../utils/Constants/careerPathways";
import BackButton from "../components/common/BackButton";

const COLOR_PRESETS = ["#EEF2FF", "#DBEAFE", "#DCFCE7", "#FEF3C7", "#FCE7F3"];
const LEVEL_PRESETS = ["Beginner", "Intermediate", "Advanced"];
const STAGE_OPTIONS: CareerStageId[] = ["year-1", "year-2", "year-3"];

const CreateCoursePage: React.FC<any> = ({ navigation }) => {
  const user = useSelector((state: RootState) => state.user);
  const isMentor = user?.isLoggedIn && user?.userType === "mentor";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [intro, setIntro] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [careerTrack, setCareerTrack] = useState<CareerTrackId>(
    "frontend-engineering"
  );
  const [targetCareerStage, setTargetCareerStage] =
    useState<CareerStageId>("year-2");
  const [skillsTaughtText, setSkillsTaughtText] = useState("");
  const [color, setColor] = useState("#EEF2FF");
  const [estimatedTime, setEstimatedTime] = useState("2h 30m");
  const [isFree, setIsFree] = useState(false);
  const [priceText, setPriceText] = useState("19.99");

  const [modules, setModules] = useState<Module[]>([]);
  const [moduleTitle, setModuleTitle] = useState("");
  const [moduleSummary, setModuleSummary] = useState("");
  const [topicTitle, setTopicTitle] = useState("");
  const [topicDesc, setTopicDesc] = useState("");

  const [outcomes, setOutcomes] = useState<string[]>([]);
  const [newOutcome, setNewOutcome] = useState("");
  const [saving, setSaving] = useState(false);

  if (!isMentor) {
    return (
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        <View style={styles.topBar}>
          <BackButton onPress={() => navigation.goBack()} />
          <Text style={styles.topBarTitle}>Mentor Studio</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.guardWrapper}>
          <View style={styles.guardCard}>
            <View style={styles.guardIconCircle}>
              <Ionicons name="school-outline" size={30} color="#2563EB" />
            </View>
            <Text style={styles.guardTitle}>Verified Mentors Only</Text>
            <Text style={styles.guardDesc}>
              {user?.isLoggedIn
                ? "Your account is currently a Member account. Members can learn and take courses, while verified Mentors can create and sell courses."
                : "Please sign in and qualify as a Mentor to create and sell courses."}
            </Text>
            <TouchableOpacity
              style={styles.createBtn}
              onPress={() =>
                navigation.navigate(
                  user?.isLoggedIn ? "BecomeMentorScreen" : "LoginScreen"
                )
              }
            >
              <Text style={styles.createBtnText}>
                {user?.isLoggedIn
                  ? "View Mentor Criteria"
                  : "Sign In / Sign Up"}
              </Text>
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const addModule = () => {
    if (!moduleTitle.trim()) {
      Toast.show({
        type: "error",
        text1: "Module Title Required",
        text2: "Enter a title for the module.",
      });
      return;
    }

    const newMod: Module = {
      id: `mod-${Date.now()}-${modules.length + 1}`,
      title: moduleTitle.trim(),
      summary: moduleSummary.trim() || `Core concepts in ${moduleTitle.trim()}`,
      challengePrompt: `Apply what you learned in ${moduleTitle.trim()}`,
      topics: [
        {
          title: topicTitle.trim() || `${moduleTitle.trim()} Foundations`,
          description:
            topicDesc.trim() ||
            `Step-by-step walkthrough of ${moduleTitle.trim()}.`,
          keyPoints: [
            `Understand core principles of ${moduleTitle.trim()}`,
            "Practice hands-on implementation",
          ],
          content:
            topicDesc.trim() ||
            `Welcome to ${moduleTitle.trim()}. Review the key ideas and complete the module check.`,
        },
      ],
    };

    setModules([...modules, newMod]);
    setModuleTitle("");
    setModuleSummary("");
    setTopicTitle("");
    setTopicDesc("");
  };

  const addOutcome = () => {
    if (newOutcome.trim() !== "") {
      setOutcomes([...outcomes, newOutcome.trim()]);
      setNewOutcome("");
    }
  };

  const saveCourse = async () => {
    if (!title.trim() || !description.trim()) {
      Toast.show({
        type: "error",
        text1: "Missing Fields",
        text2: "Please provide at least a course title and description.",
      });
      return;
    }

    const parsedPrice = isFree ? 0 : parseFloat(priceText);
    if (!isFree && (Number.isNaN(parsedPrice) || parsedPrice <= 0)) {
      Toast.show({
        type: "error",
        text1: "Invalid Price",
        text2: "Enter a valid price greater than $0 or choose Free.",
      });
      return;
    }

    const finalModules: Module[] =
      modules.length > 0
        ? modules
        : [
            {
              id: `mod-${Date.now()}`,
              title: "Module 1: Getting Started",
              summary: `Introduction to ${title.trim()}`,
              challengePrompt: `Practice core concepts of ${title.trim()}`,
              topics: [
                {
                  title: "Course Kickoff",
                  description: description.trim(),
                  content: intro.trim() || description.trim(),
                },
              ],
            },
          ];

    const parsedSkillsTaught = skillsTaughtText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      intro: intro.trim() || description.trim(),
      level,
      careerTrack,
      targetCareerStage,
      skillsTaught:
        parsedSkillsTaught.length > 0
          ? parsedSkillsTaught
          : [title.trim()],
      color,
      estimatedTime: estimatedTime.trim() || "2h",
      price: parsedPrice,
      isFree: parsedPrice === 0,
      outcomes:
        outcomes.length > 0
          ? outcomes
          : [`Master practical skills in ${title.trim()}`],
      modules: finalModules,
      salesCount: 0,
    };

    setSaving(true);
    const saved = await authService.pushCourseToFirebase(newCourse);
    setSaving(false);

    if (saved) {
      Toast.show({
        type: "success",
        text1: "Course Published!",
        text2:
          parsedPrice > 0
            ? `"${title.trim()}" is now listed for $${parsedPrice.toFixed(2)}.`
            : `"${title.trim()}" is now live for Members.`,
      });
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.topBarTitle}>Mentor Studio</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>Course Publisher · 85% Revenue Share</Text>
          <Text style={styles.heroTitle}>Create & Sell Course</Text>
          <Text style={styles.heroSub}>
            Design structured modules that map directly into Members’ 3-Year Career Pathways.
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>Course Details</Text>

          <Text style={styles.label}>Course Title</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="e.g., Full-Stack React Native"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />

          <Text style={styles.label}>Short Description</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="What students will build and learn"
            placeholderTextColor="#94A3B8"
            multiline
            style={[styles.input, { height: 72 }]}
          />

          <Text style={styles.label}>Course Overview</Text>
          <TextInput
            value={intro}
            onChangeText={setIntro}
            placeholder="Detailed overview shown on course description page"
            placeholderTextColor="#94A3B8"
            multiline
            style={[styles.input, { height: 80 }]}
          />

          <Text style={styles.label}>Level</Text>
          <View style={styles.chipRow}>
            {LEVEL_PRESETS.map((lvl) => (
              <TouchableOpacity
                key={lvl}
                style={[styles.chip, level === lvl && styles.chipActive]}
                onPress={() => setLevel(lvl)}
              >
                <Text
                  style={[
                    styles.chipText,
                    level === lvl && styles.chipTextActive,
                  ]}
                >
                  {lvl}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Career Pathway Track</Text>
          <View style={styles.chipRow}>
            {CAREER_TRACKS.map((track) => (
              <TouchableOpacity
                key={track.id}
                style={[
                  styles.chip,
                  careerTrack === track.id && styles.chipActive,
                ]}
                onPress={() => setCareerTrack(track.id)}
              >
                <Text
                  style={[
                    styles.chipText,
                    careerTrack === track.id && styles.chipTextActive,
                  ]}
                >
                  {track.shortName}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Target Career Stage</Text>
          <View style={styles.chipRow}>
            {STAGE_OPTIONS.map((stg) => (
              <TouchableOpacity
                key={stg}
                style={[
                  styles.chip,
                  targetCareerStage === stg && styles.chipActive,
                ]}
                onPress={() => setTargetCareerStage(stg)}
              >
                <Text
                  style={[
                    styles.chipText,
                    targetCareerStage === stg && styles.chipTextActive,
                  ]}
                >
                  {STAGE_LABELS[stg]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Skills Unlocked (comma-separated)</Text>
          <TextInput
            value={skillsTaughtText}
            onChangeText={setSkillsTaughtText}
            placeholder="e.g., React, TypeScript, State Architecture, Testing"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />

          <Text style={styles.label}>Card Accent Color</Text>
          <View style={styles.chipRow}>
            {COLOR_PRESETS.map((preset) => (
              <TouchableOpacity
                key={preset}
                style={[
                  styles.colorDot,
                  { backgroundColor: preset },
                  color === preset && styles.colorDotActive,
                ]}
                onPress={() => setColor(preset)}
              />
            ))}
          </View>

          <Text style={styles.label}>Pricing</Text>
          <View style={styles.chipRow}>
            <TouchableOpacity
              style={[styles.chip, !isFree && styles.chipActive]}
              onPress={() => setIsFree(false)}
            >
              <Text style={[styles.chipText, !isFree && styles.chipTextActive]}>
                Paid Course (Sell)
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.chip, isFree && styles.chipActive]}
              onPress={() => setIsFree(true)}
            >
              <Text style={[styles.chipText, isFree && styles.chipTextActive]}>
                Free Course
              </Text>
            </TouchableOpacity>
          </View>

          {!isFree && (
            <>
              <Text style={styles.label}>Price (USD)</Text>
              <TextInput
                value={priceText}
                onChangeText={setPriceText}
                keyboardType="decimal-pad"
                placeholder="19.99"
                placeholderTextColor="#94A3B8"
                style={styles.input}
              />
            </>
          )}

          <Text style={styles.label}>Estimated Time</Text>
          <TextInput
            value={estimatedTime}
            onChangeText={setEstimatedTime}
            placeholder="e.g., 3h 30m"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>Add Course Module</Text>
          <TextInput
            value={moduleTitle}
            onChangeText={setModuleTitle}
            placeholder="Module title (e.g., State Management)"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
          <TextInput
            value={moduleSummary}
            onChangeText={setModuleSummary}
            placeholder="Module summary"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
          <TextInput
            value={topicTitle}
            onChangeText={setTopicTitle}
            placeholder="First lesson topic title"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
          <TextInput
            value={topicDesc}
            onChangeText={setTopicDesc}
            placeholder="Lesson content / explanation"
            placeholderTextColor="#94A3B8"
            multiline
            style={[styles.input, { height: 68 }]}
          />
          <TouchableOpacity onPress={addModule} style={styles.addBtn}>
            <Text style={styles.addBtnText}>+ Add Module</Text>
          </TouchableOpacity>

          {modules.map((mod, index) => (
            <View key={mod.id} style={styles.addedRow}>
              <Text style={styles.listItem}>
                {index + 1}. {mod.title} · {mod.topics.length} lesson
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>Learning Outcomes</Text>
          <View style={{ flexDirection: "row", marginBottom: 10 }}>
            <TextInput
              value={newOutcome}
              onChangeText={setNewOutcome}
              placeholder="Add learning outcome"
              placeholderTextColor="#94A3B8"
              style={[styles.input, { flex: 1, marginRight: 8, marginBottom: 0 }]}
            />
            <TouchableOpacity onPress={addOutcome} style={styles.addInlineBtn}>
              <Text style={styles.addBtnText}>Add</Text>
            </TouchableOpacity>
          </View>
          {outcomes.map((item, idx) => (
            <Text key={idx} style={styles.listItem}>
              • {item}
            </Text>
          ))}
        </View>

        <TouchableOpacity
          activeOpacity={0.88}
          style={[styles.createBtn, saving && { opacity: 0.7 }]}
          disabled={saving}
          onPress={saveCourse}
        >
          <Text style={styles.createBtnText}>
            {saving
              ? "Publishing Course..."
              : isFree
              ? "Publish Free Course"
              : `Publish & Sell · $${Number(priceText || 0).toFixed(2)}`}
          </Text>
          {!saving && (
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreateCoursePage;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC", paddingTop: 36 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  topBarTitle: { fontSize: 17, fontWeight: "900", color: "#0F172A" },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 80 },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  heroEyebrow: { fontSize: 12, fontWeight: "700", color: "#93C5FD" },
  heroTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 4,
  },
  heroSub: {
    fontSize: 13,
    color: "#CBD5E1",
    lineHeight: 19,
    marginTop: 6,
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  sectionHeading: {
    fontSize: 16.5,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 12,
  },
  label: { fontSize: 13, fontWeight: "800", color: "#334155", marginBottom: 6 },
  input: {
    backgroundColor: "#F8FAFC",
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 12,
    color: "#0F172A",
    fontSize: 14,
  },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 11,
    backgroundColor: "#F1F5F9",
  },
  chipActive: { backgroundColor: "#2563EB" },
  chipText: { fontSize: 12.5, fontWeight: "700", color: "#475569" },
  chipTextActive: { color: "#FFFFFF" },
  colorDot: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: "#CBD5E1",
  },
  colorDotActive: { borderColor: "#0F172A", borderWidth: 3 },
  addBtn: {
    backgroundColor: "#0F172A",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  addInlineBtn: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 18,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  addBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 13.5 },
  addedRow: {
    backgroundColor: "#F8FAFC",
    padding: 11,
    borderRadius: 12,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  listItem: { fontSize: 13, color: "#0F172A", marginBottom: 4, fontWeight: "700" },
  createBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  createBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 15 },
  guardWrapper: { paddingHorizontal: 16, marginTop: 18 },
  guardCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 22,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  guardIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  guardTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 8,
    textAlign: "center",
  },
  guardDesc: {
    fontSize: 13.5,
    color: "#64748B",
    lineHeight: 20,
    marginBottom: 20,
    textAlign: "center",
  },
});