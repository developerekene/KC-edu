import React, { useEffect, useMemo, useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAppSelector } from "../../redux/hooks";
import { authService } from "../../redux/configration/auth.service";
import { CAREER_TRACKS } from "../../utils/Constants/careerPathways";
import {
  CareerTrackId,
  OfficeHourBooking,
  PublicMentorDirectoryRecord,
} from "../../utils/TypesAndInterface/TypesAndInterface";
import { fetchVerifiedMentorsFromFirestore } from "../../services/firebaseRepository";

export const MentorOfficeHoursSection: React.FC = () => {
  const user = useAppSelector((state) => state.user);
  const bookings = user.officeHourBookings || [];
  const userTrackId = user.careerProfile?.trackId || "frontend-engineering";

  const [mentors, setMentors] = useState<PublicMentorDirectoryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [trackFilter, setTrackFilter] = useState<"all" | CareerTrackId>("all");
  const [selectedMentor, setSelectedMentor] =
    useState<PublicMentorDirectoryRecord | null>(null);
  const [selectedTopic, setSelectedTopic] = useState("");
  const [selectedSlotIdx, setSelectedSlotIdx] = useState(0);
  const [notes, setNotes] = useState("");
  const [bookingBusy, setBookingBusy] = useState(false);

  const loadMentors = async () => {
    if (!user?.isLoggedIn) {
      setMentors([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const records = await fetchVerifiedMentorsFromFirestore();
      setMentors(records);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMentors();
  }, [user?.isLoggedIn]);

  const filteredMentors = useMemo(() => {
    const base =
      trackFilter === "all"
        ? mentors
        : mentors.filter((m) => m.trackId === trackFilter);

    // Prioritize mentors in the user's chosen career track
    return [...base].sort((a, b) => {
      const aMatch = a.trackId === userTrackId ? 0 : 1;
      const bMatch = b.trackId === userTrackId ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [mentors, trackFilter, userTrackId]);

  const openBookingModal = (mentor: PublicMentorDirectoryRecord) => {
    setSelectedMentor(mentor);
    setSelectedTopic(
      mentor.specialties[0] || "Career Strategy & Portfolio Review"
    );
    setSelectedSlotIdx(0);
    setNotes("");
  };

  const confirmBooking = async () => {
    if (!selectedMentor || bookingBusy) return;
    const rawSlot =
      selectedMentor.availableSlots[selectedSlotIdx] ||
      "Flexible · Schedule via Mentor Message";
    const [datePart, ...timeParts] = rawSlot.split("·");
    const dateLabel = (datePart || "Upcoming").trim();
    const timeSlot = timeParts.join("·").trim() || "30-Min Session";

    const booking: OfficeHourBooking = {
      id: `oh-${Date.now()}`,
      mentorId: selectedMentor.uid,
      mentorName: selectedMentor.name,
      mentorTitle: selectedMentor.title,
      sessionTopic: selectedTopic || "Career Strategy & Portfolio Review",
      dateLabel,
      timeSlot,
      priceUsd: selectedMentor.rateUsd || 0,
      notes:
        notes.trim() ||
        "Review my career pathway progress and portfolio positioning.",
      status: "confirmed",
      bookedAt: new Date().toISOString(),
    };

    setBookingBusy(true);
    const res = await authService.bookMentorOfficeHours(booking);
    setBookingBusy(false);

    if (res.success) {
      setSelectedMentor(null);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="videocam-outline" size={20} color="#1D4ED8" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>1-ON-1 MENTORSHIP & REVIEWS</Text>
          <Text style={styles.title}>Verified Mentor Office Hours</Text>
        </View>
        {bookings.length > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countBadgeText}>{bookings.length} Booked</Text>
          </View>
        )}
      </View>

      <Text style={styles.subtitle}>
        Book focused 30-minute portfolio audits, code reviews, and promotion
        strategy coaching with live, KYC-verified Knowledge City Mentors.
      </Text>

      {/* Track Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 14 }}
        contentContainerStyle={{ gap: 8 }}
      >
        <TouchableOpacity
          style={[
            styles.filterChip,
            trackFilter === "all" && styles.filterChipActive,
          ]}
          onPress={() => setTrackFilter("all")}
        >
          <Text
            style={[
              styles.filterChipText,
              trackFilter === "all" && styles.filterChipTextActive,
            ]}
          >
            All Verified ({mentors.length})
          </Text>
        </TouchableOpacity>
        {CAREER_TRACKS.map((t) => {
          const active = trackFilter === t.id;
          return (
            <TouchableOpacity
              key={t.id}
              style={[styles.filterChip, active && styles.filterChipActive]}
              onPress={() => setTrackFilter(t.id)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  active && styles.filterChipTextActive,
                ]}
              >
                {t.shortName}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Live Mentor Cards or Honest Empty State */}
      {loading ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptySub}>
            Loading verified mentors from Knowledge City...
          </Text>
        </View>
      ) : filteredMentors.length === 0 ? (
        <View style={styles.emptyBox}>
          <Ionicons name="people-outline" size={26} color="#2563EB" />
          <Text style={styles.emptyTitle}>
            No verified mentors listed for this filter yet
          </Text>
          <Text style={styles.emptySub}>
            Knowledge City only lists real, KYC-verified Mentors. Complete your
            Mentor qualification criteria in Mentor Studio to appear in this
            directory and coach members in your field.
          </Text>
          <TouchableOpacity style={styles.refreshBtn} onPress={loadMentors}>
            <Ionicons name="refresh-outline" size={14} color="#2563EB" />
            <Text style={styles.refreshBtnText}>Refresh Directory</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.mentorList}>
          {filteredMentors.map((mentor) => (
            <View key={mentor.uid} style={styles.mentorCard}>
              <View style={styles.mentorTop}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{mentor.initials}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.nameRow}>
                    <Text style={styles.mentorName}>{mentor.name}</Text>
                    <Ionicons
                      name="checkmark-circle"
                      size={14}
                      color="#2563EB"
                    />
                  </View>
                  <Text style={styles.mentorTitle}>{mentor.title}</Text>
                  <Text style={styles.metaText}>
                    {mentor.coursesCount} published course
                    {mentor.coursesCount === 1 ? "" : "s"}
                  </Text>
                </View>
                <View style={styles.priceBox}>
                  <Text style={styles.priceVal}>
                    {mentor.rateUsd > 0 ? `$${mentor.rateUsd}` : "Free"}
                  </Text>
                  <Text style={styles.priceSub}>/ 30m</Text>
                </View>
              </View>

              {mentor.bio ? (
                <Text style={styles.mentorBio}>{mentor.bio}</Text>
              ) : null}

              {mentor.specialties.length > 0 && (
                <View style={styles.specWrap}>
                  {mentor.specialties.map((sp) => (
                    <View key={sp} style={styles.specTag}>
                      <Text style={styles.specTagText}>{sp}</Text>
                    </View>
                  ))}
                </View>
              )}

              <View style={styles.slotPreviewRow}>
                <Ionicons name="time-outline" size={14} color="#64748B" />
                <Text style={styles.slotPreviewText}>
                  Availability: {mentor.availableSlots.join(" · ")}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.bookBtn}
                onPress={() => openBookingModal(mentor)}
              >
                <Ionicons name="calendar-outline" size={15} color="#FFFFFF" />
                <Text style={styles.bookBtnText}>Book 30-Min Session</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Upcoming Bookings */}
      {bookings.length > 0 && (
        <View style={styles.bookingsBox}>
          <Text style={styles.bookingsTitle}>
            Your Confirmed Sessions ({bookings.length})
          </Text>
          {bookings.map((b) => (
            <View key={b.id} style={styles.bookingRow}>
              <View style={styles.bookingDot} />
              <View style={{ flex: 1 }}>
                <Text style={styles.bookingMentor}>
                  {b.mentorName} · {b.dateLabel} ({b.timeSlot})
                </Text>
                <Text style={styles.bookingTopic}>{b.sessionTopic}</Text>
                <Text style={styles.bookingNotes} numberOfLines={2}>
                  Agenda: {b.notes}
                </Text>
              </View>
              <View style={styles.confirmedTag}>
                <Text style={styles.confirmedTagText}>Confirmed</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Booking Modal */}
      <Modal
        visible={Boolean(selectedMentor)}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedMentor(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalTitle}>
                  Book with {selectedMentor?.name}
                </Text>
                <Text style={styles.modalSub}>
                  {selectedMentor?.title} ·{" "}
                  {selectedMentor && selectedMentor.rateUsd > 0
                    ? `$${selectedMentor.rateUsd} / 30 min`
                    : "Community Session"}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedMentor(null)}>
                <Ionicons name="close" size={22} color="#475569" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.fieldLabel}>1. Select Session Focus</Text>
              <View style={styles.choiceList}>
                {(selectedMentor?.specialties &&
                selectedMentor.specialties.length > 0
                  ? selectedMentor.specialties
                  : [
                      "Career Strategy & Portfolio Review",
                      "Code & Architecture Feedback",
                      "3-Year Promotion Positioning",
                    ]
                ).map((topic) => {
                  const active = selectedTopic === topic;
                  return (
                    <TouchableOpacity
                      key={topic}
                      style={[
                        styles.choiceItem,
                        active && styles.choiceItemActive,
                      ]}
                      onPress={() => setSelectedTopic(topic)}
                    >
                      <Ionicons
                        name={active ? "radio-button-on" : "radio-button-off"}
                        size={16}
                        color={active ? "#2563EB" : "#94A3B8"}
                      />
                      <Text
                        style={[
                          styles.choiceText,
                          active && styles.choiceTextActive,
                        ]}
                      >
                        {topic}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>2. Choose Time Slot</Text>
              <View style={styles.slotsCol}>
                {(selectedMentor?.availableSlots || []).map((slot, idx) => {
                  const active = selectedSlotIdx === idx;
                  return (
                    <TouchableOpacity
                      key={`${slot}-${idx}`}
                      style={[styles.slotBtn, active && styles.slotBtnActive]}
                      onPress={() => setSelectedSlotIdx(idx)}
                    >
                      <Text
                        style={[
                          styles.slotTime,
                          active && { color: "#FFFFFF" },
                        ]}
                      >
                        {slot}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>
                3. Session Goals / Portfolio Link (Optional)
              </Text>
              <TextInput
                style={styles.notesInput}
                multiline
                value={notes}
                onChangeText={(txt: string) => setNotes(txt)}
                placeholder="Share your GitHub/portfolio URL or promotion questions to review..."
                placeholderTextColor="#94A3B8"
              />

              <TouchableOpacity
                style={[
                  styles.bookBtn,
                  { marginTop: 14, paddingVertical: 13 },
                  bookingBusy && { opacity: 0.6 },
                ]}
                disabled={bookingBusy}
                onPress={confirmBooking}
              >
                <Ionicons name="checkmark-circle" size={16} color="#FFFFFF" />
                <Text style={styles.bookBtnText}>
                  {bookingBusy
                    ? "Saving Booking..."
                    : selectedMentor && selectedMentor.rateUsd > 0
                    ? `Confirm Booking ($${selectedMentor.rateUsd})`
                    : "Confirm Free Session"}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#1D4ED8",
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  countBadge: {
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  countBadgeText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#1D4ED8",
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: "#475569",
    marginBottom: 12,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  filterChipActive: {
    backgroundColor: "#0F172A",
    borderColor: "#0F172A",
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
  },
  filterChipTextActive: {
    color: "#FFFFFF",
  },
  emptyBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    gap: 6,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "center",
    marginTop: 4,
  },
  emptySub: {
    fontSize: 12.5,
    color: "#64748B",
    lineHeight: 18,
    textAlign: "center",
  },
  refreshBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9,
    backgroundColor: "#EFF6FF",
  },
  refreshBtnText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2563EB",
  },
  mentorList: {
    gap: 12,
  },
  mentorCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 10,
  },
  mentorTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1E3A8A",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  mentorName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
  },
  mentorTitle: {
    fontSize: 12,
    color: "#475569",
    marginTop: 1,
  },
  metaText: {
    fontSize: 11.5,
    fontWeight: "600",
    color: "#334155",
    marginTop: 2,
  },
  priceBox: {
    alignItems: "flex-end",
  },
  priceVal: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
  },
  priceSub: {
    fontSize: 10,
    color: "#64748B",
  },
  mentorBio: {
    fontSize: 12.5,
    color: "#475569",
    lineHeight: 18,
  },
  specWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  specTag: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
  },
  specTagText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#334155",
  },
  slotPreviewRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  slotPreviewText: {
    flex: 1,
    fontSize: 11.5,
    color: "#64748B",
  },
  bookBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: "#2563EB",
    paddingVertical: 11,
    borderRadius: 10,
  },
  bookBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  bookingsBox: {
    marginTop: 16,
    backgroundColor: "#EFF6FF",
    borderRadius: 14,
    padding: 13,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    gap: 10,
  },
  bookingsTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#1E3A8A",
  },
  bookingRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
    backgroundColor: "#FFFFFF",
    padding: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },
  bookingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2563EB",
    marginTop: 5,
  },
  bookingMentor: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
  },
  bookingTopic: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1D4ED8",
    marginTop: 2,
  },
  bookingNotes: {
    fontSize: 11.5,
    color: "#64748B",
    marginTop: 2,
  },
  confirmedTag: {
    backgroundColor: "#D1FAE5",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  confirmedTagText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#047857",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    justifyContent: "center",
    padding: 18,
  },
  modalCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    maxHeight: "86%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
  },
  modalSub: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#334155",
    marginTop: 10,
    marginBottom: 6,
  },
  choiceList: {
    gap: 7,
  },
  choiceItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F8FAFC",
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  choiceItemActive: {
    backgroundColor: "#EFF6FF",
    borderColor: "#2563EB",
  },
  choiceText: {
    flex: 1,
    fontSize: 12.5,
    color: "#334155",
  },
  choiceTextActive: {
    color: "#1E3A8A",
    fontWeight: "700",
  },
  slotsCol: {
    gap: 8,
  },
  slotBtn: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  slotBtnActive: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  slotTime: {
    fontSize: 12.5,
    fontWeight: "800",
    color: "#0F172A",
  },
  notesInput: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 11,
    minHeight: 74,
    textAlignVertical: "top",
    fontSize: 13,
    color: "#0F172A",
  },
});
