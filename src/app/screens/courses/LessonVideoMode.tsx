import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getVideoId } from "../../utils/Constants/videoLibrary";
import YoutubeIframe from "react-native-youtube-iframe";
import BackButton from "../../components/common/BackButton";

type Props = {
  route: any;
  navigation: any;
};

const { width: W } = Dimensions.get("window");
const VIDEO_HEIGHT = (W * 9) / 16;

const LessonVideoMode: React.FC<Props> = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { module, course } = route.params;
  const topics = module.topics;

  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentTopic = topics[selectedIndex];

  const courseKey = course.title.toLowerCase().replace(/\s+/g, "-");
  const moduleKey = module.title.toLowerCase().replace(/\s+/g, "-");
  const videoId = getVideoId(courseKey, moduleKey, selectedIndex);

  const handleCompleteModule = async () => {
    const { store } = await import("../../redux/store");
    const { markModuleCompleted } = await import("../../redux/slice/user");
    const { authService } = await import(
      "../../redux/configration/auth.service"
    );
    const Toast = (await import("react-native-toast-message")).default;
    const stateUser = store.getState().user;
    if (!stateUser.isLoggedIn) {
      Toast.show({
        type: "info",
        text1: "Sign In to Save Progress",
        text2: "Create a free Member account to track completion.",
      });
      navigation.navigate("LoginScreen");
      return;
    }
    store.dispatch(
      markModuleCompleted({
        courseId: course.id,
        moduleId: module.id,
        totalModules: course.modules?.length || 1,
      })
    );
    await authService.syncLearningProgressToFirestore();
    Toast.show({
      type: "success",
      text1: "Module Completed!",
      text2: `${module.title} marked complete.`,
    });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* DARK NAVY HEADER */}
      <View
        style={[
          styles.header,
          { paddingTop: Math.max(insets.top, 20) + 24 },
        ]}
      >
        <View style={styles.headerTopRow}>
          <BackButton variant="dark" onPress={() => navigation.goBack()} />
          <Text style={styles.headerMeta}>
            Video Mode · {selectedIndex + 1} of {topics.length}
          </Text>
        </View>
        <Text style={styles.headerTitle} numberOfLines={2}>
          {module.title}
        </Text>
      </View>

      {/* VIDEO PLAYER */}
      <View style={styles.videoWrapper}>
        <YoutubeIframe
          key={videoId}
          height={VIDEO_HEIGHT}
          width={W}
          videoId={videoId}
          play={false}
        />
      </View>

      {/* NOW PLAYING */}
      <View style={styles.nowPlaying}>
        <Text style={styles.nowPlayingLabel}>Now Playing</Text>
        <Text style={styles.nowPlayingTitle}>{currentTopic.title}</Text>
        {currentTopic.description ? (
          <Text style={styles.nowPlayingDesc}>{currentTopic.description}</Text>
        ) : null}
      </View>

      {/* TOPIC LIST */}
      <ScrollView
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.listHeading}>Lesson Queue</Text>
        {topics.map((topic: any, index: number) => {
          const isActive = index === selectedIndex;
          return (
            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              style={[styles.topicCard, isActive && styles.topicCardActive]}
              onPress={() => setSelectedIndex(index)}
            >
              <View style={[styles.badge, isActive && styles.badgeActive]}>
                <Text
                  style={[styles.badgeText, isActive && styles.badgeTextActive]}
                >
                  {index + 1}
                </Text>
              </View>
              <Text
                style={[styles.topicTitle, isActive && styles.topicTitleActive]}
              >
                {topic.title}
              </Text>
              {isActive && (
                <Text style={styles.playingLabel}>Playing</Text>
              )}
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.completeBtn}
          onPress={handleCompleteModule}
        >
          <Ionicons name="checkmark-circle-outline" size={18} color="#FFFFFF" />
          <Text style={styles.completeBtnText}>Mark Module Complete</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* PREV / NEXT BAR */}
      <View
        style={[
          styles.navBar,
          { paddingBottom: Math.max(insets.bottom, 16) },
        ]}
      >
        <TouchableOpacity
          style={[styles.navBtn, selectedIndex === 0 && styles.navBtnDisabled]}
          disabled={selectedIndex === 0}
          activeOpacity={0.8}
          onPress={() => setSelectedIndex((i) => i - 1)}
        >
          <Ionicons name="chevron-back" size={16} color="#FFFFFF" />
          <Text style={styles.navBtnText}>Prev</Text>
        </TouchableOpacity>

        <Text style={styles.navCount}>
          {selectedIndex + 1} / {topics.length}
        </Text>

        <TouchableOpacity
          style={[
            styles.navBtn,
            selectedIndex === topics.length - 1 && styles.navBtnDisabled,
          ]}
          disabled={selectedIndex === topics.length - 1}
          activeOpacity={0.8}
          onPress={() => setSelectedIndex((i) => i + 1)}
        >
          <Text style={styles.navBtnText}>Next</Text>
          <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LessonVideoMode;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: {
    backgroundColor: "#0F172A",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  headerMeta: { fontSize: 12, fontWeight: "700", color: "#93C5FD" },
  headerTitle: { fontSize: 20, fontWeight: "900", color: "#FFFFFF" },
  videoWrapper: {
    width: W,
    height: VIDEO_HEIGHT,
    backgroundColor: "#0F172A",
  },
  nowPlaying: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  nowPlayingLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 3,
  },
  nowPlayingTitle: { fontSize: 17, fontWeight: "900", color: "#0F172A" },
  nowPlayingDesc: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
    lineHeight: 18,
  },
  listContent: { padding: 16, paddingBottom: 24 },
  listHeading: {
    fontSize: 14,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 10,
  },
  topicCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  topicCardActive: {
    backgroundColor: "#EFF6FF",
    borderColor: "#2563EB",
  },
  badge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  badgeActive: { backgroundColor: "#2563EB" },
  badgeText: { fontSize: 13, fontWeight: "800", color: "#64748B" },
  badgeTextActive: { color: "#FFFFFF" },
  topicTitle: { flex: 1, fontSize: 14.5, fontWeight: "700", color: "#0F172A" },
  topicTitleActive: { color: "#1D4ED8", fontWeight: "800" },
  playingLabel: { fontSize: 12, fontWeight: "800", color: "#2563EB" },
  completeBtn: {
    marginTop: 8,
    backgroundColor: "#16A34A",
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  completeBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 14.5 },
  navBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  navBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  navBtnDisabled: { backgroundColor: "#CBD5E1" },
  navBtnText: { color: "#FFFFFF", fontWeight: "800", fontSize: 13.5 },
  navCount: { fontSize: 13, fontWeight: "800", color: "#475569" },
});
