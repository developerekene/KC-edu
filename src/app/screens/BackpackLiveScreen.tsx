import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { RootState } from "../redux/store";
import BackButton from "../components/common/BackButton";
import {
  BackpackChatMessageRecord,
  BackpackLiveSessionRecord,
  fetchActiveBackpackSessions,
  fetchBackpackChatMessages,
  postBackpackChatMessage,
  upsertBackpackSession,
} from "../services/firebaseRepository";

const BACKPACK_TOPICS = [
  "Tech Talk",
  "AI Prompting Lab",
  "Design Critique",
  "Physics & Study",
  "Creator Stream",
  "Mentor Q&A",
];

const formatDuration = (seconds: number): string => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
};

const BackpackLiveScreen: React.FC<any> = ({ navigation }) => {
  const user = useSelector((state: RootState) => state.user);
  const isAuthenticated = Boolean(user?.isLoggedIn);

  const [sessionTitle, setSessionTitle] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(BACKPACK_TOPICS[0]);
  const [wantCamera, setWantCamera] = useState(true);
  const [wantMic, setWantMic] = useState(true);
  const [wantScreenShare, setWantScreenShare] = useState(false);

  const [activeSession, setActiveSession] =
    useState<BackpackLiveSessionRecord | null>(null);
  const [isHosting, setIsHosting] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isMicOn, setIsMicOn] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [mediaNotice, setMediaNotice] = useState<string>("");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [liveRooms, setLiveRooms] = useState<BackpackLiveSessionRecord[]>([]);
  const [loadingRooms, setLoadingRooms] = useState(false);

  const [chatMessages, setChatMessages] = useState<BackpackChatMessageRecord[]>(
    []
  );
  const [chatInput, setChatInput] = useState("");

  const videoElRef = useRef<any>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);

  const userName =
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
    user?.email ||
    "Member";
  const userInitials = (() => {
    const f = (user?.firstName || "").trim();
    const l = (user?.lastName || "").trim();
    if (f || l) return `${f.charAt(0)}${l.charAt(0)}`.toUpperCase();
    return (user?.initials || "KC").toUpperCase().slice(0, 2);
  })();
  const userRole =
    user?.userType === "mentor"
      ? "Verified Mentor"
      : user?.careerProfile?.currentRoleTitle || "Member";

  const loadActiveRooms = async () => {
    if (!isAuthenticated) {
      setLiveRooms([]);
      return;
    }
    setLoadingRooms(true);
    try {
      const rooms = await fetchActiveBackpackSessions();
      setLiveRooms(rooms);
    } finally {
      setLoadingRooms(false);
    }
  };

  useEffect(() => {
    loadActiveRooms();
  }, [isAuthenticated]);

  // Live broadcast timer
  useEffect(() => {
    if (!activeSession || activeSession.status !== "live") {
      setElapsedSeconds(0);
      return;
    }
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [activeSession?.id, activeSession?.status]);

  // Attach active media stream to HTML5 <video> on web whenever active stream changes
  const attachPreviewStream = (stream: MediaStream | null) => {
    if (Platform.OS !== "web" || !videoElRef.current) return;
    try {
      videoElRef.current.srcObject = stream;
      if (stream && typeof videoElRef.current.play === "function") {
        videoElRef.current.play().catch(() => {});
      }
    } catch {
      // Ignore autoplay interruptions
    }
  };

  useEffect(() => {
    if (!isHosting) return;
    if (isScreenSharing && screenStreamRef.current) {
      attachPreviewStream(screenStreamRef.current);
    } else if (isCameraOn && cameraStreamRef.current) {
      attachPreviewStream(cameraStreamRef.current);
    } else {
      attachPreviewStream(null);
    }
  }, [isHosting, isScreenSharing, isCameraOn]);

  const stopAllMediaStreams = () => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((t) => t.stop());
      cameraStreamRef.current = null;
    }
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach((t) => t.stop());
      screenStreamRef.current = null;
    }
    attachPreviewStream(null);
  };

  // Cleanup hardware devices when leaving screen
  useEffect(() => {
    return () => {
      stopAllMediaStreams();
    };
  }, []);

  const requestCameraAndMic = async (
    enableVideo: boolean,
    enableAudio: boolean
  ): Promise<{ videoOk: boolean; audioOk: boolean }> => {
    if (
      Platform.OS !== "web" ||
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setMediaNotice(
        "Live audio & room chat are ready. Browser camera/screen preview requires a WebRTC-capable browser."
      );
      return { videoOk: false, audioOk: enableAudio };
    }

    if (!enableVideo && !enableAudio) {
      return { videoOk: false, audioOk: false };
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: enableVideo,
        audio: enableAudio,
      });
      cameraStreamRef.current = stream;
      setMediaNotice("");
      return {
        videoOk: enableVideo && stream.getVideoTracks().length > 0,
        audioOk: enableAudio && stream.getAudioTracks().length > 0,
      };
    } catch {
      setMediaNotice(
        "Camera or microphone permission was unavailable. You can still host your Backpack talk, share your screen, and chat live."
      );
      return { videoOk: false, audioOk: false };
    }
  };

  const startScreenShareCapture = async (): Promise<boolean> => {
    if (
      Platform.OS !== "web" ||
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getDisplayMedia !== "function"
    ) {
      Toast.show({
        type: "info",
        text1: "Screen Share",
        text2: "Screen sharing is available on desktop web browsers.",
      });
      return false;
    }

    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });
      screenStreamRef.current = displayStream;
      setIsScreenSharing(true);
      setMediaNotice("");

      const videoTrack = displayStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.onended = () => {
          screenStreamRef.current = null;
          setIsScreenSharing(false);
          if (activeSession) {
            const updated = { ...activeSession, isScreenSharing: false };
            setActiveSession(updated);
            upsertBackpackSession(updated);
          }
        };
      }
      return true;
    } catch {
      Toast.show({
        type: "info",
        text1: "Screen share cancelled",
        text2: "You can share your screen anytime during your live talk.",
      });
      return false;
    }
  };

  const handleGoLive = async () => {
    const cleanTitle =
      sessionTitle.trim() || `${selectedTopic} with ${user?.firstName || "Host"}`;

    const { videoOk, audioOk } = await requestCameraAndMic(wantCamera, wantMic);
    let screenOk = false;
    if (wantScreenShare) {
      screenOk = await startScreenShareCapture();
    }

    const newSession: BackpackLiveSessionRecord = {
      id: `bp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      hostUid: user?.uniqueId || "local-host",
      hostName: userName,
      hostInitials: userInitials,
      hostRole: userRole,
      title: cleanTitle,
      topic: selectedTopic,
      isScreenSharing: screenOk,
      isVideoEnabled: videoOk,
      isAudioEnabled: audioOk,
      status: "live",
      startedAt: new Date().toISOString(),
    };

    setIsCameraOn(videoOk);
    setIsMicOn(audioOk);
    setIsScreenSharing(screenOk);
    setIsHosting(true);
    setActiveSession(newSession);
    setChatMessages([]);
    setElapsedSeconds(0);

    await upsertBackpackSession(newSession);
    loadActiveRooms();

    Toast.show({
      type: "success",
      text1: "You are LIVE on Backpack",
      text2: cleanTitle,
    });
  };

  const handleToggleMic = async () => {
    if (!isHosting) return;
    if (cameraStreamRef.current) {
      const audioTracks = cameraStreamRef.current.getAudioTracks();
      if (audioTracks.length > 0) {
        const next = !isMicOn;
        audioTracks.forEach((t) => {
          t.enabled = next;
        });
        setIsMicOn(next);
        if (activeSession) {
          const updated = { ...activeSession, isAudioEnabled: next };
          setActiveSession(updated);
          upsertBackpackSession(updated);
        }
        return;
      }
    }
    const { audioOk } = await requestCameraAndMic(isCameraOn, !isMicOn);
    setIsMicOn(audioOk);
    if (activeSession) {
      const updated = { ...activeSession, isAudioEnabled: audioOk };
      setActiveSession(updated);
      upsertBackpackSession(updated);
    }
  };

  const handleToggleCamera = async () => {
    if (!isHosting) return;
    if (cameraStreamRef.current) {
      const videoTracks = cameraStreamRef.current.getVideoTracks();
      if (videoTracks.length > 0) {
        const next = !isCameraOn;
        videoTracks.forEach((t) => {
          t.enabled = next;
        });
        setIsCameraOn(next);
        if (activeSession) {
          const updated = { ...activeSession, isVideoEnabled: next };
          setActiveSession(updated);
          upsertBackpackSession(updated);
        }
        return;
      }
    }
    const { videoOk } = await requestCameraAndMic(true, isMicOn);
    setIsCameraOn(videoOk);
    if (activeSession) {
      const updated = { ...activeSession, isVideoEnabled: videoOk };
      setActiveSession(updated);
      upsertBackpackSession(updated);
    }
  };

  const handleToggleScreenShare = async () => {
    if (!isHosting) return;
    if (isScreenSharing) {
      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach((t) => t.stop());
        screenStreamRef.current = null;
      }
      setIsScreenSharing(false);
      if (activeSession) {
        const updated = { ...activeSession, isScreenSharing: false };
        setActiveSession(updated);
        upsertBackpackSession(updated);
      }
      return;
    }

    const ok = await startScreenShareCapture();
    if (ok && activeSession) {
      const updated = { ...activeSession, isScreenSharing: true };
      setActiveSession(updated);
      upsertBackpackSession(updated);
    }
  };

  const handleEndOrLeaveSession = async () => {
    stopAllMediaStreams();
    if (activeSession && isHosting) {
      await upsertBackpackSession({
        ...activeSession,
        status: "ended",
        isScreenSharing: false,
        isVideoEnabled: false,
        isAudioEnabled: false,
        endedAt: new Date().toISOString(),
      });
    }
    setActiveSession(null);
    setIsHosting(false);
    setIsCameraOn(false);
    setIsMicOn(false);
    setIsScreenSharing(false);
    setMediaNotice("");
    loadActiveRooms();
    Toast.show({
      type: "info",
      text1: isHosting ? "Backpack Live ended" : "Left Backpack room",
      text2: "Your broadcast devices have been turned off.",
    });
  };

  const handleJoinRoom = async (room: BackpackLiveSessionRecord) => {
    stopAllMediaStreams();
    setIsHosting(room.hostUid === user?.uniqueId);
    setActiveSession(room);
    setIsScreenSharing(room.isScreenSharing);
    setIsCameraOn(room.isVideoEnabled);
    setIsMicOn(room.isAudioEnabled);
    const msgs = await fetchBackpackChatMessages(room.id);
    setChatMessages(msgs);
  };

  const handleCopyInvite = () => {
    if (!activeSession) return;
    const shareText = `Join my Backpack Live session: "${activeSession.title}" (Room ID: ${activeSession.id})`;
    if (
      Platform.OS === "web" &&
      typeof navigator !== "undefined" &&
      navigator.clipboard?.writeText
    ) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    Toast.show({
      type: "success",
      text1: "Room invite copied",
      text2: `Room ID: ${activeSession.id}`,
    });
  };

  const handleSendChat = async () => {
    const trimmed = chatInput.trim();
    if (!trimmed || !activeSession) return;

    const msg: BackpackChatMessageRecord = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sessionId: activeSession.id,
      uid: user?.uniqueId || "member",
      author: userName,
      initials: userInitials,
      text: trimmed,
      createdAt: new Date().toISOString(),
    };

    setChatMessages((prev) => [...prev, msg]);
    setChatInput("");
    await postBackpackChatMessage(activeSession.id, msg);
  };

  const hasWebVideoPreview =
    Platform.OS === "web" && isHosting && (isScreenSharing || isCameraOn);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <BackButton onPress={() => navigation.goBack()} />
        <View style={styles.topTitleWrap}>
          <View style={styles.liveDotSmall} />
          <Text style={styles.topBarTitle}>Backpack Live</Text>
        </View>
        <TouchableOpacity style={styles.refreshBtn} onPress={loadActiveRooms}>
          <Ionicons name="refresh-outline" size={20} color="#0F172A" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ACTIVE LIVE STAGE */}
        {activeSession ? (
          <View>
            <View style={styles.stageCard}>
              <View style={styles.stageHeaderRow}>
                <View style={styles.liveBadge}>
                  <View style={styles.liveDotWhite} />
                  <Text style={styles.liveBadgeText}>
                    LIVE · {formatDuration(elapsedSeconds)}
                  </Text>
                </View>
                <Text style={styles.stageTopicTag}>{activeSession.topic}</Text>
              </View>

              <Text style={styles.stageTitle}>{activeSession.title}</Text>
              <Text style={styles.stageHostLine}>
                Hosted by {activeSession.hostName} · {activeSession.hostRole}
              </Text>

              {/* 16:9 VIDEO / SCREEN PREVIEW STAGE */}
              <View style={styles.videoFrame}>
                {hasWebVideoPreview ? (
                  React.createElement("video", {
                    ref: videoElRef,
                    autoPlay: true,
                    playsInline: true,
                    muted: true,
                    style: {
                      width: "100%",
                      height: "100%",
                      objectFit: isScreenSharing ? "contain" : "cover",
                      backgroundColor: "#020617",
                      borderRadius: 14,
                    },
                  })
                ) : (
                  <View style={styles.videoPlaceholder}>
                    <View style={styles.hostAvatarLarge}>
                      <Text style={styles.hostAvatarLargeText}>
                        {activeSession.hostInitials}
                      </Text>
                    </View>
                    <Text style={styles.videoPlaceholderTitle}>
                      {isHosting
                        ? isMicOn
                          ? "Voice Talk Live on Backpack"
                          : "Live Studio Active"
                        : `Connected to ${activeSession.hostName}'s Backpack Talk`}
                    </Text>
                    <Text style={styles.videoPlaceholderSub}>
                      {isHosting
                        ? "Turn on Camera or tap Share Screen below to broadcast video."
                        : "Use Live Talk Chat below to ask questions and communicate."}
                    </Text>
                  </View>
                )}

                {isScreenSharing && (
                  <View style={styles.screenSharingOverlayBadge}>
                    <Ionicons name="desktop-outline" size={13} color="#FFFFFF" />
                    <Text style={styles.screenSharingOverlayText}>
                      Sharing Screen
                    </Text>
                  </View>
                )}
              </View>

              {mediaNotice ? (
                <Text style={styles.mediaNoticeText}>{mediaNotice}</Text>
              ) : null}

              {/* LIVE MEDIA CONTROL DOCK */}
              <View style={styles.controlsDock}>
                {isHosting && (
                  <>
                    <TouchableOpacity
                      style={[
                        styles.controlBtn,
                        !isMicOn && styles.controlBtnMuted,
                      ]}
                      onPress={handleToggleMic}
                    >
                      <Ionicons
                        name={isMicOn ? "mic-outline" : "mic-off-outline"}
                        size={18}
                        color="#FFFFFF"
                      />
                      <Text style={styles.controlBtnLabel}>
                        {isMicOn ? "Mic On" : "Muted"}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.controlBtn,
                        !isCameraOn && styles.controlBtnMuted,
                      ]}
                      onPress={handleToggleCamera}
                    >
                      <Ionicons
                        name={
                          isCameraOn ? "videocam-outline" : "videocam-off-outline"
                        }
                        size={18}
                        color="#FFFFFF"
                      />
                      <Text style={styles.controlBtnLabel}>
                        {isCameraOn ? "Video On" : "Video Off"}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.controlBtn,
                        isScreenSharing && styles.controlBtnActiveBlue,
                      ]}
                      onPress={handleToggleScreenShare}
                    >
                      <Ionicons name="desktop-outline" size={18} color="#FFFFFF" />
                      <Text style={styles.controlBtnLabel}>
                        {isScreenSharing ? "Stop Share" : "Share Screen"}
                      </Text>
                    </TouchableOpacity>
                  </>
                )}

                <TouchableOpacity
                  style={styles.controlBtn}
                  onPress={handleCopyInvite}
                >
                  <Ionicons name="share-social-outline" size={18} color="#FFFFFF" />
                  <Text style={styles.controlBtnLabel}>Invite</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.controlBtn, styles.controlBtnEnd]}
                  onPress={handleEndOrLeaveSession}
                >
                  <Ionicons name="call-outline" size={18} color="#FFFFFF" />
                  <Text style={styles.controlBtnLabel}>
                    {isHosting ? "End Live" : "Leave"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* LIVE TALK CHAT & Q&A */}
            <View style={styles.chatCard}>
              <View style={styles.chatHeaderRow}>
                <Text style={styles.chatTitle}>Live Talk Chat & Q&A</Text>
                <Text style={styles.chatCount}>
                  {chatMessages.length} message
                  {chatMessages.length === 1 ? "" : "s"}
                </Text>
              </View>

              {chatMessages.length === 0 ? (
                <View style={styles.emptyChatBox}>
                  <Text style={styles.emptyChatText}>
                    Start the conversation — drop links, discussion prompts, or
                    questions for your Backpack session.
                  </Text>
                </View>
              ) : (
                <View style={styles.chatList}>
                  {chatMessages.map((msg) => (
                    <View key={msg.id} style={styles.chatBubbleRow}>
                      <View style={styles.chatAvatar}>
                        <Text style={styles.chatAvatarText}>{msg.initials}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.chatAuthor}>{msg.author}</Text>
                        <Text style={styles.chatBody}>{msg.text}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}

              <View style={styles.chatComposerRow}>
                <TextInput
                  style={styles.chatInput}
                  placeholder="Write a message or Q&A prompt..."
                  placeholderTextColor="#94A3B8"
                  value={chatInput}
                  onChangeText={setChatInput}
                  onSubmitEditing={handleSendChat}
                />
                <TouchableOpacity
                  style={styles.chatSendBtn}
                  onPress={handleSendChat}
                >
                  <Ionicons name="send" size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ) : (
          /* PRE-BROADCAST STUDIO SETUP */
          <View>
            <View style={styles.heroCard}>
              <View style={styles.heroEyebrowRow}>
                <View style={styles.liveDotWhite} />
                <Text style={styles.heroEyebrow}>BACKPACK LIVE STUDIO</Text>
              </View>
              <Text style={styles.heroTitle}>Go Live on Backpack</Text>
              <Text style={styles.heroSub}>
                You can now go live on Backpack. Share screen, communicate, host
                talks, share video and more with Knowledge City members.
              </Text>

              <View style={styles.capabilityGrid}>
                <View style={styles.capabilityItem}>
                  <Ionicons name="desktop-outline" size={16} color="#93C5FD" />
                  <Text style={styles.capabilityText}>Share Screen</Text>
                </View>
                <View style={styles.capabilityItem}>
                  <Ionicons name="videocam-outline" size={16} color="#93C5FD" />
                  <Text style={styles.capabilityText}>Share Video</Text>
                </View>
                <View style={styles.capabilityItem}>
                  <Ionicons name="mic-outline" size={16} color="#93C5FD" />
                  <Text style={styles.capabilityText}>Host Talks</Text>
                </View>
                <View style={styles.capabilityItem}>
                  <Ionicons name="chatbubbles-outline" size={16} color="#93C5FD" />
                  <Text style={styles.capabilityText}>Communicate Live</Text>
                </View>
              </View>
            </View>

            {/* SETUP FORM */}
            <View style={styles.setupCard}>
              <Text style={styles.sectionHeading}>Start a Live Session</Text>

              <Text style={styles.fieldLabel}>Session Title</Text>
              <TextInput
                style={styles.textInput}
                placeholder="e.g., Live AI Prompting Lab & Screen Walkthrough"
                placeholderTextColor="#94A3B8"
                value={sessionTitle}
                onChangeText={setSessionTitle}
              />

              <Text style={styles.fieldLabel}>Talk Topic</Text>
              <View style={styles.topicsWrap}>
                {BACKPACK_TOPICS.map((topic) => {
                  const selected = selectedTopic === topic;
                  return (
                    <TouchableOpacity
                      key={topic}
                      style={[
                        styles.topicChip,
                        selected && styles.topicChipActive,
                      ]}
                      onPress={() => setSelectedTopic(topic)}
                    >
                      <Text
                        style={[
                          styles.topicChipText,
                          selected && styles.topicChipTextActive,
                        ]}
                      >
                        {topic}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>Broadcast Controls</Text>
              <View style={styles.toggleRow}>
                <TouchableOpacity
                  style={[
                    styles.toggleCard,
                    wantCamera && styles.toggleCardActive,
                  ]}
                  onPress={() => setWantCamera((v) => !v)}
                >
                  <Ionicons
                    name={wantCamera ? "videocam" : "videocam-off-outline"}
                    size={18}
                    color={wantCamera ? "#2563EB" : "#64748B"}
                  />
                  <Text
                    style={[
                      styles.toggleCardText,
                      wantCamera && styles.toggleCardTextActive,
                    ]}
                  >
                    Video {wantCamera ? "On" : "Off"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.toggleCard, wantMic && styles.toggleCardActive]}
                  onPress={() => setWantMic((v) => !v)}
                >
                  <Ionicons
                    name={wantMic ? "mic" : "mic-off-outline"}
                    size={18}
                    color={wantMic ? "#2563EB" : "#64748B"}
                  />
                  <Text
                    style={[
                      styles.toggleCardText,
                      wantMic && styles.toggleCardTextActive,
                    ]}
                  >
                    Audio {wantMic ? "On" : "Off"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.toggleCard,
                    wantScreenShare && styles.toggleCardActive,
                  ]}
                  onPress={() => setWantScreenShare((v) => !v)}
                >
                  <Ionicons
                    name="desktop-outline"
                    size={18}
                    color={wantScreenShare ? "#2563EB" : "#64748B"}
                  />
                  <Text
                    style={[
                      styles.toggleCardText,
                      wantScreenShare && styles.toggleCardTextActive,
                    ]}
                  >
                    Screen {wantScreenShare ? "On" : "Off"}
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                activeOpacity={0.88}
                style={styles.goLivePrimaryBtn}
                onPress={handleGoLive}
              >
                <Ionicons name="radio-outline" size={18} color="#FFFFFF" />
                <Text style={styles.goLivePrimaryBtnText}>
                  Start Going Live on Backpack
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* LIVE ROOMS DIRECTORY (REAL FIRESTORE SESSIONS ONLY) */}
        <View style={styles.roomsSection}>
          <View style={styles.roomsHeaderRow}>
            <Text style={styles.sectionHeading}>Active Backpack Rooms</Text>
            <Text style={styles.roomsCount}>
              {liveRooms.length} Live
            </Text>
          </View>

          {loadingRooms ? (
            <View style={styles.emptyRoomsCard}>
              <Text style={styles.emptyRoomsSub}>
                Checking active Backpack live talks...
              </Text>
            </View>
          ) : liveRooms.length > 0 ? (
            liveRooms.map((room) => (
              <TouchableOpacity
                key={room.id}
                style={styles.roomCard}
                onPress={() => handleJoinRoom(room)}
              >
                <View style={styles.roomAvatar}>
                  <Text style={styles.roomAvatarText}>{room.hostInitials}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.roomTitleRow}>
                    <View style={styles.liveDotSmall} />
                    <Text style={styles.roomTopic}>{room.topic}</Text>
                  </View>
                  <Text style={styles.roomTitle} numberOfLines={1}>
                    {room.title}
                  </Text>
                  <Text style={styles.roomMeta} numberOfLines={1}>
                    {room.hostName}
                    {room.isScreenSharing ? " · Sharing Screen" : ""}
                    {room.isVideoEnabled ? " · Video" : ""}
                  </Text>
                </View>
                <View style={styles.joinPill}>
                  <Text style={styles.joinPillText}>Join</Text>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyRoomsCard}>
              <Ionicons name="radio-outline" size={24} color="#2563EB" />
              <Text style={styles.emptyRoomsTitle}>
                No other live rooms on air right now
              </Text>
              <Text style={styles.emptyRoomsSub}>
                Start a live Backpack talk above to share your screen, host a
                walkthrough, or run a live study Q&A.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BackpackLiveScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingTop: 36,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  topTitleWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  topBarTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#0F172A",
  },
  refreshBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  liveDotSmall: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
  },
  liveDotWhite: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 42,
  },
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  heroEyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    alignSelf: "flex-start",
    backgroundColor: "#DC2626",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 10,
  },
  heroEyebrow: {
    color: "#FFFFFF",
    fontSize: 10.5,
    fontWeight: "900",
    letterSpacing: 0.6,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  heroSub: {
    fontSize: 13.5,
    color: "#CBD5E1",
    lineHeight: 20,
    marginTop: 6,
  },
  capabilityGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 16,
  },
  capabilityItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.22)",
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 11,
  },
  capabilityText: {
    color: "#E2E8F0",
    fontSize: 12,
    fontWeight: "700",
  },
  setupCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 20,
  },
  sectionHeading: {
    fontSize: 16.5,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 10,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#334155",
    marginTop: 10,
    marginBottom: 7,
  },
  textInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: "#0F172A",
  },
  topicsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  topicChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  topicChipActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  topicChipText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#475569",
  },
  topicChipTextActive: {
    color: "#FFFFFF",
  },
  toggleRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  toggleCard: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    gap: 5,
  },
  toggleCardActive: {
    backgroundColor: "#EFF6FF",
    borderColor: "#93C5FD",
  },
  toggleCardText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
  },
  toggleCardTextActive: {
    color: "#1D4ED8",
  },
  goLivePrimaryBtn: {
    backgroundColor: "#2563EB",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  goLivePrimaryBtnText: {
    color: "#FFFFFF",
    fontSize: 14.5,
    fontWeight: "900",
  },
  stageCard: {
    backgroundColor: "#0F172A",
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
  },
  stageHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#DC2626",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  liveBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  stageTopicTag: {
    color: "#93C5FD",
    fontSize: 12,
    fontWeight: "800",
  },
  stageTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  stageHostLine: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 3,
    marginBottom: 12,
  },
  videoFrame: {
    width: "100%",
    height: 230,
    borderRadius: 15,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.22)",
    overflow: "hidden",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  videoPlaceholder: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  hostAvatarLarge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  hostAvatarLargeText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
  },
  videoPlaceholderTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
    textAlign: "center",
  },
  videoPlaceholderSub: {
    color: "#94A3B8",
    fontSize: 12,
    textAlign: "center",
    marginTop: 4,
    lineHeight: 17,
  },
  screenSharingOverlayBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(37, 99, 235, 0.92)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  screenSharingOverlayText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
  mediaNoticeText: {
    color: "#FDE68A",
    fontSize: 12,
    marginTop: 10,
    lineHeight: 17,
  },
  controlsDock: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14,
  },
  controlBtn: {
    flexGrow: 1,
    minWidth: 74,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: "center",
    gap: 4,
  },
  controlBtnMuted: {
    backgroundColor: "rgba(100,116,139,0.35)",
  },
  controlBtnActiveBlue: {
    backgroundColor: "#2563EB",
  },
  controlBtnEnd: {
    backgroundColor: "#DC2626",
  },
  controlBtnLabel: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },
  chatCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 20,
  },
  chatHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  chatTitle: {
    fontSize: 15.5,
    fontWeight: "900",
    color: "#0F172A",
  },
  chatCount: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
  },
  emptyChatBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  emptyChatText: {
    fontSize: 12.5,
    color: "#64748B",
    lineHeight: 18,
  },
  chatList: {
    gap: 10,
    marginBottom: 12,
  },
  chatBubbleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    backgroundColor: "#F8FAFC",
    padding: 10,
    borderRadius: 12,
  },
  chatAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  chatAvatarText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  chatAuthor: {
    fontSize: 12,
    fontWeight: "800",
    color: "#0F172A",
  },
  chatBody: {
    fontSize: 13,
    color: "#334155",
    marginTop: 2,
    lineHeight: 18,
  },
  chatComposerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  chatInput: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
    fontSize: 13.5,
    color: "#0F172A",
  },
  chatSendBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  roomsSection: {
    marginTop: 4,
  },
  roomsHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  roomsCount: {
    fontSize: 12.5,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 10,
  },
  roomCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  roomAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
  },
  roomAvatarText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  roomTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  roomTopic: {
    fontSize: 11,
    fontWeight: "800",
    color: "#DC2626",
  },
  roomTitle: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  roomMeta: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  joinPill: {
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#BFDBFE",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  joinPillText: {
    color: "#2563EB",
    fontSize: 12.5,
    fontWeight: "800",
  },
  emptyRoomsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    gap: 6,
  },
  emptyRoomsTitle: {
    fontSize: 14.5,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "center",
  },
  emptyRoomsSub: {
    fontSize: 12.5,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 18,
  },
});
