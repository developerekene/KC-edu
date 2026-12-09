import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { SelectedVideoResult } from "./mentorMediaHelper";

type Props = {
  value: SelectedVideoResult | null;
  onChange: (video: SelectedVideoResult | null) => void;
  maxSeconds?: number;
};

export const MentorVideoPitchBox: React.FC<Props> = ({
  value,
  onChange,
  maxSeconds = 180,
}) => {
  const [clipTitle, setClipTitle] = useState(value?.name || "");
  const [durationInput, setDurationInput] = useState(
    value?.durationSec ? String(value.durationSec) : "90"
  );

  const handleAttach = () => {
    const cleanName = clipTitle.trim();
    const secs = Number(durationInput);
    if (!cleanName) {
      Toast.show({
        type: "error",
        text1: "Video File Required",
        text2: "Enter your recorded pitch video file name.",
      });
      return;
    }
    if (Number.isNaN(secs) || secs <= 0 || secs > maxSeconds) {
      Toast.show({
        type: "error",
        text1: "Invalid Duration",
        text2: `Duration must be between 1 and ${maxSeconds} seconds (3 minutes max).`,
      });
      return;
    }
    onChange({
      name: cleanName,
      durationSec: Math.round(secs),
      source: "recording",
    });
  };

  return (
    <View style={styles.box}>
      <Text style={styles.hint}>
        Max 3 minutes (180s). Cover what you will teach, why it is relevant, and
        who will benefit.
      </Text>

      {value ? (
        <View style={styles.attachedRow}>
          <Ionicons name="videocam" size={20} color="#16A34A" />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.attachedName}>{value.name}</Text>
            <Text style={styles.attachedMeta}>
              Duration: {Math.floor(value.durationSec / 60)}:
              {String(value.durationSec % 60).padStart(2, "0")} / 3:00 max
            </Text>
          </View>
          <TouchableOpacity onPress={() => onChange(null)}>
            <Ionicons name="close-circle" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={{ gap: 8 }}>
          <TextInput
            style={styles.input}
            placeholder="Pitch recording filename (e.g., intro-pitch.mp4)"
            value={clipTitle}
            onChangeText={setClipTitle}
          />
          <TextInput
            style={styles.input}
            placeholder="Duration in seconds (max 180)"
            keyboardType="numeric"
            value={durationInput}
            onChangeText={setDurationInput}
          />
          <TouchableOpacity style={styles.btn} onPress={handleAttach}>
            <Ionicons name="videocam-outline" size={16} color="#FFFFFF" />
            <Text style={styles.btnText}>Attach Pitch Recording (≤ 3 min)</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 12,
  },
  hint: {
    fontSize: 12,
    color: "#475569",
    lineHeight: 17,
    marginBottom: 10,
  },
  attachedRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0FDF4",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#BBF7D0",
  },
  attachedName: { fontSize: 13, fontWeight: "800", color: "#0F172A" },
  attachedMeta: { fontSize: 11, color: "#15803D", marginTop: 2 },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 10,
    fontSize: 13,
    color: "#0F172A",
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    borderRadius: 10,
  },
  btnText: { color: "#FFFFFF", fontSize: 13, fontWeight: "800" },
});
