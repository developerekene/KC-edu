import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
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
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backArrow}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.guardCard}>
          <Text style={styles.guardTitle}>Mentors Only</Text>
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
                ? "View Mentor Criteria →"
                : "Sign In / Sign Up →"}
            </Text>
          </TouchableOpacity>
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
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backArrow}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.header}>Create & Sell Course</Text>

        <Text style={styles.label}>Course Title</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g., Full-Stack React Native"
          style={styles.input}
        />

        <Text style={styles.label}>Short Description</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="What students will build and learn"
          multiline
          style={[styles.input, { height: 72 }]}
        />

        <Text style={styles.label}>Course Overview</Text>
        <TextInput
          value={intro}
          onChangeText={setIntro}
          placeholder="Detailed overview shown on course description page"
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
                style={[styles.chipText, level === lvl && styles.chipTextActive]}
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

        <Text style={styles.label}>Target Career Stage (Auto-Maps to Roadmaps)</Text>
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
          style={styles.input}
        />

        <Text style={styles.label}>Card Theme Color</Text>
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
              style={styles.input}
            />
          </>
        )}

        <Text style={styles.label}>Estimated Time</Text>
        <TextInput
          value={estimatedTime}
          onChangeText={setEstimatedTime}
          placeholder="e.g., 3h 30m"
          style={styles.input}
        />

        <Text style={styles.label}>Add Course Module</Text>
        <View style={styles.subCard}>
          <TextInput
            value={moduleTitle}
            onChangeText={setModuleTitle}
            placeholder="Module title (e.g., State Management)"
            style={styles.input}
          />
          <TextInput
            value={moduleSummary}
            onChangeText={setModuleSummary}
            placeholder="Module summary"
            style={styles.input}
          />
          <TextInput
            value={topicTitle}
            onChangeText={setTopicTitle}
            placeholder="First lesson topic title"
            style={styles.input}
          />
          <TextInput
            value={topicDesc}
            onChangeText={setTopicDesc}
            placeholder="Lesson content / explanation"
            multiline
            style={[styles.input, { height: 64 }]}
          />
          <TouchableOpacity onPress={addModule} style={styles.addBtn}>
            <Text style={styles.addBtnText}>+ Add Module</Text>
          </TouchableOpacity>
        </View>

        {modules.map((mod, index) => (
          <View key={mod.id} style={styles.addedRow}>
            <Text style={styles.listItem}>
              {index + 1}. {mod.title} ({mod.topics.length} lesson)
            </Text>
          </View>
        ))}

        <Text style={[styles.label, { marginTop: 10 }]}>Learning Outcomes</Text>
        <View style={{ flexDirection: "row", marginBottom: 8 }}>
          <TextInput
            value={newOutcome}
            onChangeText={setNewOutcome}
            placeholder="Add learning outcome"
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

        <TouchableOpacity
          style={[styles.createBtn, { marginTop: 24 }, saving && { opacity: 0.7 }]}
          disabled={saving}
          onPress={saveCourse}
        >
          <Text style={styles.createBtnText}>
            {saving
              ? "Publishing Course..."
              : isFree
                ? "Publish Free Course"
                : `Publish & Sell for $${Number(priceText || 0).toFixed(2)}`}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CreateCoursePage;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 36, backgroundColor: "#F8FAFC" },
  header: { fontSize: 24, fontWeight: "900", marginBottom: 16, color: "#0F172A" },
  backButton: { marginBottom: 16 },
  backArrow: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  label: { fontSize: 14, fontWeight: "700", color: "#0F172A", marginBottom: 6 },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 12,
    color: "#0F172A",
  },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#E2E8F0",
  },
  chipActive: { backgroundColor: "#2563EB" },
  chipText: { fontSize: 13, fontWeight: "700", color: "#334155" },
  chipTextActive: { color: "#FFFFFF" },
  colorDot: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: "#CBD5E1",
  },
  colorDotActive: { borderColor: "#0F172A", borderWidth: 3 },
  subCard: {
    backgroundColor: "#EEF2FF",
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
  },
  addBtn: {
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  addInlineBtn: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 16,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  addBtnText: { color: "#fff", fontWeight: "700" },
  addedRow: {
    backgroundColor: "#FFFFFF",
    padding: 10,
    borderRadius: 10,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  listItem: { fontSize: 13, color: "#0F172A", marginBottom: 4, fontWeight: "600" },
  createBtn: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  createBtnText: { color: "#fff", fontWeight: "800", fontSize: 15 },
  guardCard: {
    backgroundColor: "#EEF2FF",
    padding: 24,
    borderRadius: 20,
    marginTop: 20,
  },
  guardTitle: { fontSize: 22, fontWeight: "900", color: "#0F172A", marginBottom: 8 },
  guardDesc: { fontSize: 14, color: "#334155", lineHeight: 20, marginBottom: 18 },
});