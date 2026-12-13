import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BackButton from "../../components/common/BackButton";

type Props = {
  route: any;
  navigation: any;
};

const ModuleOverviewScreen: React.FC<Props> = ({ route, navigation }) => {
  const insets = useSafeAreaInsets();
  const { module, course } = route.params;
  const [showModeModal, setShowModeModal] = useState(false);

  const startMode = (mode: "TEXT" | "VIDEO") => {
    setShowModeModal(false);
    navigation.navigate(
      mode === "TEXT" ? "LessonPlayerScreen" : "LessonVideoMode",
      { module, course }
    );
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
            {course.title} · {module.topics?.length || 0} Topics
          </Text>
        </View>

        <Text style={styles.courseTitle}>{module.title}</Text>
        <Text style={styles.courseSubtitle}>
          {module.summary || "Review all lesson topics before choosing Text or Video mode."}
        </Text>
      </View>

      {/* MODULE TOPICS */}
      <FlatList
        data={module.topics}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <View style={styles.topicCard}>
            <View style={styles.topicIndexBox}>
              <Text style={styles.topicIndex}>{index + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.topicText}>{item.title}</Text>
              <Text style={styles.topicDescription}>{item.description}</Text>
            </View>
          </View>
        )}
      />

      {/* START MODULE BUTTON */}
      <View
        style={[
          styles.bottomCTA,
          { paddingBottom: Math.max(insets.bottom, 18) },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.primaryButton}
          onPress={() => setShowModeModal(true)}
        >
          <Text style={styles.primaryButtonText}>Start Module</Text>
          <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* MODE SELECT MODAL */}
      <Modal
        animationType="slide"
        transparent
        visible={showModeModal}
        onRequestClose={() => setShowModeModal(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowModeModal(false)}
        />

        <View style={styles.modalSheet}>
          <View style={styles.sheetHandle} />
          <Text style={styles.modalTitle}>Choose Learning Mode</Text>

          <TouchableOpacity
            style={styles.modeBtn}
            activeOpacity={0.82}
            onPress={() => startMode("TEXT")}
          >
            <View style={[styles.modeIconBox, { backgroundColor: "#EFF6FF" }]}>
              <Ionicons name="book-outline" size={22} color="#2563EB" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.modeBtnTitle}>Text & Practical Mode</Text>
              <Text style={styles.modeBtnDesc}>
                Read structured lessons, key takeaways, and hands-on tasks
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modeBtn}
            activeOpacity={0.82}
            onPress={() => startMode("VIDEO")}
          >
            <View style={[styles.modeIconBox, { backgroundColor: "#F5F3FF" }]}>
              <Ionicons name="play-circle-outline" size={22} color="#7C3AED" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.modeBtnTitle}>Guided Video Mode</Text>
              <Text style={styles.modeBtnDesc}>
                Watch curated topic walkthrough videos step by step
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default ModuleOverviewScreen;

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
  courseTitle: { fontSize: 23, fontWeight: "900", color: "#FFFFFF" },
  courseSubtitle: {
    fontSize: 13.5,
    color: "#CBD5E1",
    marginTop: 6,
    lineHeight: 19,
  },
  listContent: { padding: 16, paddingBottom: 120 },
  topicCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 12,
  },
  topicIndexBox: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  topicIndex: { color: "#2563EB", fontWeight: "900", fontSize: 14 },
  topicText: { fontSize: 15.5, fontWeight: "800", color: "#0F172A" },
  topicDescription: {
    fontSize: 13.5,
    color: "#64748B",
    marginTop: 4,
    lineHeight: 19,
  },
  bottomCTA: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 14,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  primaryButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryButtonText: { color: "#FFFFFF", fontWeight: "800", fontSize: 15.5 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(15, 23, 42, 0.5)" },
  modalSheet: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    paddingBottom: 28,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#CBD5E1",
    alignSelf: "center",
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 14,
    color: "#0F172A",
  },
  modeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#F8FAFC",
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  modeIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  modeBtnTitle: { fontSize: 15, fontWeight: "800", color: "#0F172A" },
  modeBtnDesc: { fontSize: 12.5, color: "#64748B", marginTop: 2, lineHeight: 17 },
});
