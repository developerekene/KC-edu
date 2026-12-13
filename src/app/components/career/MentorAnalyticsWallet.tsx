import React, { useMemo, useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { addMentorPayoutRecord } from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import { MentorPayoutRecord } from "../../utils/TypesAndInterface/TypesAndInterface";

interface MentorAnalyticsWalletProps {
  onOpenBecomeMentor?: () => void;
  onOpenCreateCourse?: () => void;
}

const PAYOUT_METHODS = ["Bank Transfer", "Wise", "PayPal"] as const;

export const MentorAnalyticsWallet: React.FC<MentorAnalyticsWalletProps> = ({
  onOpenBecomeMentor,
  onOpenCreateCourse,
}) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const allCourses = useAppSelector((state) => state.courses);
  const payouts = user.mentorPayouts || [];

  const isMentor = Boolean(user.isLoggedIn && user.userType === "mentor");

  const [payoutModalOpen, setPayoutModalOpen] = useState(false);
  const [method, setMethod] =
    useState<(typeof PAYOUT_METHODS)[number]>("Bank Transfer");
  const [destination, setDestination] = useState("");
  const [amountInput, setAmountInput] = useState("");

  const myCourses = useMemo(
    () =>
      allCourses.filter(
        (c) =>
          c.instructorId && user.uniqueId && c.instructorId === user.uniqueId
      ),
    [allCourses, user.uniqueId]
  );

  // Compute strictly from real published course sales & pricing (zero fake preview numbers)
  const analyticsRows = useMemo(() => {
    return myCourses.map((c) => {
      const sales = Math.max(0, Number(c.salesCount || 0));
      const unitPrice = c.isFree ? 0 : Math.max(0, Number(c.price || 0));
      const gross = Math.round(sales * unitPrice * 100) / 100;
      return {
        id: c.id,
        title: c.title,
        enrollments: sales,
        grossUsd: gross,
        moduleCount: c.modules?.length || 0,
        priceLabel: c.isFree || unitPrice === 0 ? "Free" : `$${unitPrice.toFixed(2)}`,
      };
    });
  }, [myCourses]);

  const grossTotal = useMemo(
    () => analyticsRows.reduce((s, r) => s + r.grossUsd, 0),
    [analyticsRows]
  );
  const netShare85 = Math.round(grossTotal * 0.85 * 100) / 100;
  const totalWithdrawn = useMemo(
    () => payouts.reduce((s, p) => s + p.amount, 0),
    [payouts]
  );
  const availableBalance = Math.max(
    0,
    Math.round((netShare85 - totalWithdrawn) * 100) / 100
  );
  const totalEnrollments = useMemo(
    () => analyticsRows.reduce((s, r) => s + r.enrollments, 0),
    [analyticsRows]
  );

  const handleRequestPayout = () => {
    if (!isMentor) {
      Toast.show({
        type: "info",
        text1: "Verified Mentor Feature",
        text2: "Upgrade to Verified Mentor status to withdraw course earnings.",
      });
      return;
    }

    const parsedAmt = Number(amountInput);
    if (Number.isNaN(parsedAmt) || parsedAmt < 10) {
      Toast.show({
        type: "error",
        text1: "Invalid Payout Amount",
        text2: "Minimum withdrawal is $10.00.",
      });
      return;
    }
    if (parsedAmt > availableBalance) {
      Toast.show({
        type: "error",
        text1: "Exceeds Available Balance",
        text2: `Available balance is $${availableBalance.toFixed(2)}.`,
      });
      return;
    }
    if (destination.trim().length < 4) {
      Toast.show({
        type: "error",
        text1: "Destination Account Required",
        text2: "Enter your payout email or bank account reference.",
      });
      return;
    }

    const record: MentorPayoutRecord = {
      id: `pay-${Date.now()}`,
      amount: Math.round(parsedAmt * 100) / 100,
      method,
      destination: destination.trim(),
      requestedAt: new Date().toISOString(),
      status: "processing",
    };

    dispatch(addMentorPayoutRecord(record));
    authService.syncLearningProgressToFirestore();
    setPayoutModalOpen(false);
    setAmountInput("");
    setDestination("");

    Toast.show({
      type: "success",
      text1: `Payout Requested · $${record.amount.toFixed(2)}`,
      text2: `Disbursing via ${record.method} (2–3 business days).`,
    });
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="wallet-outline" size={20} color="#047857" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>MENTOR ECONOMY · 85% REVENUE SHARE</Text>
          <Text style={styles.title}>Course Analytics & Payout Wallet</Text>
        </View>
        <View
          style={[
            styles.modeBadge,
            { backgroundColor: isMentor ? "#D1FAE5" : "#F1F5F9" },
          ]}
        >
          <Text
            style={[
              styles.modeBadgeText,
              { color: isMentor ? "#047857" : "#475569" },
            ]}
          >
            {isMentor ? "Live Wallet" : "Member"}
          </Text>
        </View>
      </View>

      {!isMentor && (
        <View style={styles.infoBanner}>
          <Ionicons name="school-outline" size={16} color="#1D4ED8" />
          <Text style={styles.infoBannerText}>
            Complete your Mentor criteria to publish courses and earn 85% net
            payouts on every enrollment.
          </Text>
        </View>
      )}

      {/* Real Financial KPI Grid */}
      <View style={styles.kpiHero}>
        <View style={{ flex: 1 }}>
          <Text style={styles.kpiEyebrow}>AVAILABLE FOR KYC PAYOUT (85% NET)</Text>
          <Text style={styles.kpiBalance}>${availableBalance.toFixed(2)}</Text>
          <Text style={styles.kpiSub}>
            Gross Revenue: ${grossTotal.toFixed(2)} · Withdrawn: $
            {totalWithdrawn.toFixed(2)}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.withdrawBtn}
          onPress={() => {
            if (!isMentor && onOpenBecomeMentor) {
              onOpenBecomeMentor();
              return;
            }
            setAmountInput(
              availableBalance >= 10 ? availableBalance.toFixed(2) : ""
            );
            setPayoutModalOpen(true);
          }}
        >
          <Ionicons name="cash-outline" size={15} color="#0F172A" />
          <Text style={styles.withdrawBtnText}>
            {isMentor ? "Withdraw" : "Become Mentor"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.miniGrid}>
        <View style={styles.miniBox}>
          <Text style={styles.miniVal}>{totalEnrollments}</Text>
          <Text style={styles.miniLbl}>Enrollments</Text>
        </View>
        <View style={styles.miniBox}>
          <Text style={styles.miniVal}>{myCourses.length}</Text>
          <Text style={styles.miniLbl}>Published</Text>
        </View>
        <View style={styles.miniBox}>
          <Text style={styles.miniVal}>85%</Text>
          <Text style={styles.miniLbl}>Mentor Share</Text>
        </View>
      </View>

      {/* Per-Course Analytics */}
      <View style={styles.funnelHeader}>
        <Text style={styles.sectionTitle}>Your Published Courses</Text>
        {isMentor && onOpenCreateCourse && (
          <TouchableOpacity onPress={onOpenCreateCourse}>
            <Text style={styles.createLink}>+ New Course</Text>
          </TouchableOpacity>
        )}
      </View>

      {analyticsRows.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No published courses yet</Text>
          <Text style={styles.emptySub}>
            {isMentor
              ? "Publish your first course in Mentor Studio to track live enrollments and net revenue here."
              : "Once you qualify as a Verified Mentor and publish a course, real enrollment and payout metrics will appear here."}
          </Text>
          <TouchableOpacity
            style={styles.emptyCtaBtn}
            onPress={() => {
              if (isMentor && onOpenCreateCourse) onOpenCreateCourse();
              else if (onOpenBecomeMentor) onOpenBecomeMentor();
            }}
          >
            <Text style={styles.emptyCtaText}>
              {isMentor
                ? "+ Create Your First Course"
                : "Start Mentor Qualification"}
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.courseList}>
          {analyticsRows.map((row) => (
            <View key={row.id} style={styles.courseRow}>
              <View style={styles.courseRowTop}>
                <Text style={styles.courseTitle}>{row.title}</Text>
                <Text style={styles.courseRev}>${row.grossUsd.toFixed(2)}</Text>
              </View>
              <Text style={styles.courseMeta}>
                {row.enrollments} enrollment{row.enrollments === 1 ? "" : "s"} ·{" "}
                {row.moduleCount} module{row.moduleCount === 1 ? "" : "s"} ·{" "}
                {row.priceLabel}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Payout Ledger */}
      {payouts.length > 0 && (
        <View style={styles.ledgerBox}>
          <Text style={styles.sectionTitle}>
            Payout History ({payouts.length})
          </Text>
          {payouts.map((p) => (
            <View key={p.id} style={styles.ledgerRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ledgerAmt}>${p.amount.toFixed(2)}</Text>
                <Text style={styles.ledgerMeta}>
                  {p.method} · {p.destination} ·{" "}
                  {new Date(p.requestedAt).toLocaleDateString()}
                </Text>
              </View>
              <View style={styles.statusPill}>
                <Text style={styles.statusPillText}>
                  {p.status === "paid" ? "Paid" : "Processing"}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Request Payout Modal */}
      <Modal
        visible={payoutModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setPayoutModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Request KYC Payout</Text>
              <TouchableOpacity onPress={() => setPayoutModalOpen(false)}>
                <Ionicons name="close" size={22} color="#475569" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalBalance}>
              Available Balance: ${availableBalance.toFixed(2)}
            </Text>

            <Text style={styles.fieldLabel}>Payout Method</Text>
            <View style={styles.methodRow}>
              {PAYOUT_METHODS.map((m) => {
                const active = method === m;
                return (
                  <TouchableOpacity
                    key={m}
                    style={[
                      styles.methodChip,
                      active && styles.methodChipActive,
                    ]}
                    onPress={() => setMethod(m)}
                  >
                    <Text
                      style={[
                        styles.methodChipText,
                        active && { color: "#FFFFFF" },
                      ]}
                    >
                      {m}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.fieldLabel}>Amount (USD, min $10)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={amountInput}
              onChangeText={(txt: string) => setAmountInput(txt)}
              placeholder="e.g., 50.00"
              placeholderTextColor="#94A3B8"
            />

            <Text style={styles.fieldLabel}>
              {method} Account / Email Destination
            </Text>
            <TextInput
              style={styles.input}
              autoCapitalize="none"
              value={destination}
              onChangeText={(txt: string) => setDestination(txt)}
              placeholder="Enter payout email or bank account reference"
              placeholderTextColor="#94A3B8"
            />

            <TouchableOpacity
              style={styles.confirmBtn}
              onPress={handleRequestPayout}
            >
              <Ionicons name="shield-checkmark" size={16} color="#FFFFFF" />
              <Text style={styles.confirmBtnText}>Submit Payout Request</Text>
            </TouchableOpacity>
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
    backgroundColor: "#ECFDF5",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#047857",
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  modeBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  modeBadgeText: {
    fontSize: 10.5,
    fontWeight: "800",
  },
  infoBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#EFF6FF",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    marginBottom: 12,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 11.5,
    color: "#1E3A8A",
    lineHeight: 17,
  },
  kpiHero: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#064E3B",
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
  },
  kpiEyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#A7F3D0",
    letterSpacing: 0.6,
  },
  kpiBalance: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 3,
  },
  kpiSub: {
    fontSize: 11,
    color: "#D1FAE5",
    marginTop: 3,
  },
  withdrawBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#34D399",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  withdrawBtnText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#0F172A",
  },
  miniGrid: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  miniBox: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  miniVal: {
    fontSize: 15,
    fontWeight: "800",
    color: "#0F172A",
  },
  miniLbl: {
    fontSize: 10.5,
    color: "#64748B",
    fontWeight: "600",
    marginTop: 2,
  },
  funnelHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
  },
  createLink: {
    fontSize: 12,
    fontWeight: "800",
    color: "#047857",
  },
  emptyBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 6,
  },
  emptyTitle: {
    fontSize: 13.5,
    fontWeight: "800",
    color: "#0F172A",
  },
  emptySub: {
    fontSize: 12,
    color: "#64748B",
    lineHeight: 18,
  },
  emptyCtaBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#047857",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
    marginTop: 4,
  },
  emptyCtaText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  courseList: {
    gap: 9,
  },
  courseRow: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 5,
  },
  courseRowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  courseTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
  },
  courseRev: {
    fontSize: 13,
    fontWeight: "800",
    color: "#047857",
  },
  courseMeta: {
    fontSize: 11.5,
    color: "#475569",
  },
  ledgerBox: {
    marginTop: 14,
    gap: 8,
  },
  ledgerRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    padding: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  ledgerAmt: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0F172A",
  },
  ledgerMeta: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
  },
  statusPill: {
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 7,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#1D4ED8",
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
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
  },
  modalBalance: {
    fontSize: 13,
    fontWeight: "700",
    color: "#047857",
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 5,
    marginTop: 8,
  },
  methodRow: {
    flexDirection: "row",
    gap: 8,
  },
  methodChip: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 9,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  methodChipActive: {
    backgroundColor: "#047857",
    borderColor: "#047857",
  },
  methodChipText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: "#0F172A",
  },
  confirmBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#047857",
    paddingVertical: 13,
    borderRadius: 11,
    marginTop: 14,
  },
  confirmBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
