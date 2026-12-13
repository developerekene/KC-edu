import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RootState } from "../../redux/store";
import { markModuleCompleted } from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import BackButton from "../../components/common/BackButton";

type Props = {
  route: any;
  navigation: any;
};

const LessonPlayerScreen: React.FC<Props> = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { module, course } = route.params;
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const completedList = user?.completedModules?.[course.id] || [];
  const isModuleCompleted = completedList.includes(module.id);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleCompleteModule = async () => {
    if (!user?.isLoggedIn) {
      Toast.show({
        type: "info",
        text1: "Sign In to Save Progress",
        text2: "Create a free Member account to track course completion.",
      });
      navigation.navigate("LoginScreen");
      return;
    }

    const totalModules = course.modules?.length || 1;
    dispatch(
      markModuleCompleted({
        courseId: course.id,
        moduleId: module.id,
        totalModules,
      })
    );
    await authService.syncLearningProgressToFirestore();

    const willFinishCourse =
      !isModuleCompleted && completedList.length + 1 >= totalModules;
    Toast.show({
      type: "success",
      text1: willFinishCourse ? "Course Completed!" : "Module Completed!",
      text2: willFinishCourse
        ? `You finished all modules in ${course.title}!`
        : `${module.title} marked complete.`,
    });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* DARK NAVY HEADER */}
      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top, 20) + 28 },
        ]}
      >
        <View style={styles.headerTopRow}>
          <BackButton variant="dark" onPress={() => navigation.goBack()} />
          <Text style={styles.headerMeta}>
            Text Mode · {module.topics?.length || 0} Lessons
          </Text>
        </View>

        <Text style={styles.lessonTitle}>{module.title}</Text>
        <Text style={styles.lessonSubtitle}>{course.title}</Text>
      </View>

      {/* LESSON CONTENT */}
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {module.topics.map((topic: any, index: number) => {
          return (
            <View key={index} style={styles.lessonCard}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.lessonHeaderRow}
                onPress={() => toggleExpand(index)}
              >
                <View style={styles.lessonIndexBox}>
                  <Text style={styles.lessonIndex}>{index + 1}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.lessonTopicTitle}>{topic.title}</Text>
                  <Text style={styles.lessonText}>{topic.description}</Text>
                </View>
              </TouchableOpacity>

              <View style={styles.expandedContent}>
                {topic.keyPoints && topic.keyPoints.length > 0 && (
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Key Takeaways</Text>
                    {topic.keyPoints.map((point: string, i: number) => (
                      <View key={i} style={styles.bulletRow}>
                        <Ionicons
                          name="checkmark-circle"
                          size={15}
                          color="#2563EB"
                          style={{ marginTop: 2 }}
                        />
                        <Text style={styles.bullet}>{point}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {topic.content && (
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Lesson Guide</Text>
                    <Text style={styles.contentText}>{topic.content}</Text>
                  </View>
                )}

                {topic.practical && (
                  <View style={styles.practicalBox}>
                    <Text style={styles.practicalLabel}>Hands-On Practice</Text>
                    <Text style={styles.practicalText}>{topic.practical}</Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}

        <TouchableOpacity
          activeOpacity={0.88}
          style={[
            styles.completeBtn,
            isModuleCompleted && styles.completeBtnDone,
          ]}
          onPress={handleCompleteModule}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={19}
            color="#FFFFFF"
          />
          <Text style={styles.completeBtnText}>
            {isModuleCompleted
              ? "Module Completed"
              : "Mark Module Complete"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default LessonPlayerScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: {
    backgroundColor: "#0F172A",
    paddingHorizontal: 20,
    paddingBottom: 22,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  headerMeta: { fontSize: 12, fontWeight: "700", color: "#93C5FD" },
  lessonTitle: { fontSize: 23, fontWeight: "900", color: "#FFFFFF" },
  lessonSubtitle: { fontSize: 13.5, color: "#CBD5E1", marginTop: 4 },
  contentContainer: { padding: 16, paddingBottom: 80 },
  lessonCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  lessonHeaderRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  lessonIndexBox: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  lessonIndex: { color: "#FFFFFF", fontWeight: "900", fontSize: 14 },
  lessonTopicTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 4,
  },
  lessonText: { fontSize: 13.5, color: "#64748B", lineHeight: 19 },
  expandedContent: {
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: 14,
  },
  section: { marginBottom: 14 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 8,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 6,
  },
  bullet: { flex: 1, fontSize: 13.5, color: "#334155", lineHeight: 19 },
  contentText: { fontSize: 13.5, color: "#334155", lineHeight: 21 },
  practicalBox: {
    backgroundColor: "#EFF6FF",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  practicalLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 4,
  },
  practicalText: {
    fontSize: 13.5,
    color: "#1E3A8A",
    fontWeight: "600",
    lineHeight: 20,
  },
  completeBtn: {
    marginTop: 6,
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  completeBtnDone: { backgroundColor: "#16A34A" },
  completeBtnText: { color: "#FFFFFF", fontSize: 15.5, fontWeight: "800" },
});