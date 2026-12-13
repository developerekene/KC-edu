import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import BackButton from "../components/common/BackButton";

const ChallengeDetailScreen = ({ route, navigation }: any) => {
  const insets = useSafeAreaInsets();
  const { challenge } = route.params;
  const [showModeModal, setShowModeModal] = useState(false);

  const startMode = (mode: "GAME" | "CODE") => {
    setShowModeModal(false);
    navigation.navigate(
      mode === "GAME" ? "ChallengeGameMode" : "ChallengeCodingMode",
      { challenge }
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={styles.topBar}>
        <BackButton onPress={() => navigation.goBack()} />
        <Text style={styles.topBarTitle}>Challenge Brief</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroMeta}>
            {challenge.category} · {challenge.difficulty} · {challenge.duration}
          </Text>
          <Text style={styles.title}>{challenge.title}</Text>
          <Text style={styles.description}>{challenge.shortDescription}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Scenario Context</Text>
          <Text style={styles.body}>{challenge.context}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Your Objective</Text>
          <Text style={styles.body}>{challenge.objective}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Skills Practiced</Text>
          <Text style={styles.skillsInline}>
            {(challenge.skills || []).join(" · ")}
          </Text>
        </View>
      </ScrollView>

      {/* BOTTOM CTA */}
      <View
        style={[
          styles.bottomCTA,
          { paddingBottom: Math.max(insets.bottom, 18) },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.88}
          style={styles.primaryBtn}
          onPress={() => setShowModeModal(true)}
        >
          <Text style={styles.primaryText}>Choose Start Mode</Text>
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
          <Text style={styles.modalTitle}>Select Simulation Mode</Text>

          <TouchableOpacity
            style={styles.modeBtn}
            activeOpacity={0.82}
            onPress={() => startMode("GAME")}
          >
            <View style={[styles.modeIconBox, { backgroundColor: "#EFF6FF" }]}>
              <Ionicons name="game-controller-outline" size={22} color="#2563EB" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.modeBtnTitle}>Game Mode</Text>
              <Text style={styles.modeBtnDesc}>
                Make strategic executive decisions and balance city resources
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modeBtn}
            activeOpacity={0.82}
            onPress={() => startMode("CODE")}
          >
            <View style={[styles.modeIconBox, { backgroundColor: "#ECFDF5" }]}>
              <Ionicons name="code-slash-outline" size={22} color="#059669" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.modeBtnTitle}>JavaScript Coding Mode</Text>
              <Text style={styles.modeBtnDesc}>
                Write live JavaScript functions to govern the simulation
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default ChallengeDetailScreen;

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
  scrollContent: { paddingHorizontal: 16, paddingBottom: 120 },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 20,
    marginBottom: 14,
  },
  heroMeta: { fontSize: 12, fontWeight: "700", color: "#93C5FD" },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 5,
  },
  description: {
    fontSize: 14,
    color: "#CBD5E1",
    lineHeight: 20,
    marginTop: 8,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  sectionTitle: {
    fontSize: 16.5,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 6,
  },
  body: { fontSize: 14, color: "#475569", lineHeight: 21 },
  skillsInline: {
    fontSize: 13.5,
    fontWeight: "700",
    color: "#2563EB",
    lineHeight: 20,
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
  primaryBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryText: { color: "#FFFFFF", fontSize: 15.5, fontWeight: "800" },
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
