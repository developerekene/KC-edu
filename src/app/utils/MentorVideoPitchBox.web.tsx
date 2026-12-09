import React, { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { pickVideoFile, SelectedVideoResult } from "./mentorMediaHelper";

type Props = {
  value: SelectedVideoResult | null;
  onChange: (video: SelectedVideoResult | null) => void;
  maxSeconds?: number;
};

const formatDuration = (totalSec: number) => {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

export const MentorVideoPitchBox: React.FC<Props> = ({
  value,
  onChange,
  maxSeconds = 180,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const liveVideoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const elapsedRef = useRef(0);

  const stopStreamAndTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (liveVideoRef.current) {
      liveVideoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    return () => {
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== "inactive"
      ) {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore cleanup error
        }
      }
      stopStreamAndTimer();
    };
  }, []);

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const startRecording = async () => {
    setCameraError(null);
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      const msg =
        "Camera recording is unavailable in this browser. Please upload a video file (max 3 min).";
      setCameraError(msg);
      Toast.show({ type: "error", text1: "Camera Unavailable", text2: msg });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      mediaStreamRef.current = stream;
      chunksRef.current = [];
      elapsedRef.current = 0;
      setElapsedSec(0);
      setIsRecording(true);

      setTimeout(() => {
        if (liveVideoRef.current) {
          liveVideoRef.current.srcObject = stream;
          liveVideoRef.current.play().catch(() => {});
        }
      }, 50);

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        stopStreamAndTimer();
        const recordedDuration = Math.max(1, elapsedRef.current);
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const objectUrl = URL.createObjectURL(blob);
        onChange({
          name: `mentor-intro-${Date.now()}.webm`,
          durationSec: Math.min(recordedDuration, maxSeconds),
          uri: objectUrl,
          source: "recording",
        });
        Toast.show({
          type: "success",
          text1: "Video Recorded",
          text2: `Saved ${formatDuration(Math.min(recordedDuration, maxSeconds))} intro pitch.`,
        });
      };

      recorder.start(500);
      timerRef.current = setInterval(() => {
        elapsedRef.current += 1;
        setElapsedSec(elapsedRef.current);
        if (elapsedRef.current >= maxSeconds) {
          stopRecording();
        }
      }, 1000);
    } catch (err: any) {
      stopStreamAndTimer();
      setIsRecording(false);
      const msg =
        err?.message ||
        "Camera/microphone permission was denied. You can upload a video instead.";
      setCameraError(msg);
      Toast.show({
        type: "error",
        text1: "Cannot Access Camera",
        text2: msg,
      });
    }
  };

  const handleUploadVideo = async () => {
    setCameraError(null);
    try {
      const selected = await pickVideoFile(maxSeconds);
      if (selected) {
        onChange(selected);
        Toast.show({
          type: "success",
          text1: "Intro Video Selected",
          text2: `${selected.name} (${formatDuration(selected.durationSec)})`,
        });
      }
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: "Video Rejected",
        text2: err?.message || "Please choose a video under 3 minutes.",
      });
    }
  };

  return (
    <View style={styles.box}>
      <Text style={styles.hint}>
        Max 3 minutes (03:00). Cover what you&apos;d teach, why it is relevant,
        and who would benefit.
      </Text>

      {isRecording && (
        <View style={styles.liveWrap}>
          <video
            ref={liveVideoRef}
            muted
            playsInline
            style={{
              width: "100%",
              maxHeight: 190,
              borderRadius: 10,
              backgroundColor: "#0F172A",
              objectFit: "cover",
            }}
          />
          <View style={styles.recBar}>
            <View style={styles.recDotWrap}>
              <View style={styles.recDot} />
              <Text style={styles.recTime}>
                REC {formatDuration(elapsedSec)} / {formatDuration(maxSeconds)}
              </Text>
            </View>
            <TouchableOpacity style={styles.stopBtn} onPress={stopRecording}>
              <Ionicons name="stop" size={14} color="#FFFFFF" />
              <Text style={styles.stopBtnText}>Stop & Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {!isRecording && value && (
        <View style={styles.previewWrap}>
          {value.uri ? (
            <video
              src={value.uri}
              controls
              playsInline
              style={{
                width: "100%",
                maxHeight: 180,
                borderRadius: 10,
                backgroundColor: "#0F172A",
              }}
            />
          ) : null}
          <View style={styles.attachedRow}>
            <Ionicons name="checkmark-circle" size={20} color="#16A34A" />
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.attachedName} numberOfLines={1}>
                {value.name}
              </Text>
              <Text style={styles.attachedMeta}>
                Duration: {formatDuration(value.durationSec)} / 03:00 max (
                {value.source === "recording" ? "Recorded" : "Uploaded"})
              </Text>
            </View>
            <TouchableOpacity onPress={() => onChange(null)}>
              <Ionicons name="trash-outline" size={18} color="#EF4444" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {!isRecording && (
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.recordBtn} onPress={startRecording}>
            <Ionicons name="videocam" size={16} color="#FFFFFF" />
            <Text style={styles.recordBtnText}>
              {value ? "Re-record" : "Record Video (≤ 3m)"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.uploadBtn} onPress={handleUploadVideo}>
            <Ionicons name="cloud-upload-outline" size={16} color="#1D4ED8" />
            <Text style={styles.uploadBtnText}>Upload Video</Text>
          </TouchableOpacity>
        </View>
      )}

      {cameraError ? (
        <Text style={styles.errorText}>{cameraError}</Text>
      ) : null}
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
  liveWrap: {
    marginBottom: 10,
  },
  recBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  recDotWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  recDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#DC2626",
  },
  recTime: {
    fontSize: 12,
    fontWeight: "800",
    color: "#0F172A",
  },
  stopBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#DC2626",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  stopBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  previewWrap: {
    gap: 8,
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
  actionsRow: {
    flexDirection: "row",
    gap: 8,
  },
  recordBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  recordBtnText: { color: "#FFFFFF", fontSize: 12, fontWeight: "800" },
  uploadBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#DBEAFE",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  uploadBtnText: { color: "#1D4ED8", fontSize: 12, fontWeight: "800" },
  errorText: {
    fontSize: 11,
    color: "#B91C1C",
    marginTop: 8,
    lineHeight: 16,
  },
});
