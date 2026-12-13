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
import { issueCertificateState } from "../../redux/slice/user";
import { authService } from "../../redux/configration/auth.service";
import { triggerAppAndPushNotification } from "../../utils/notificationService";
import { computePathwayProgress } from "../../utils/Constants/careerPathways";
import { DigitalCertificateRecord } from "../../utils/TypesAndInterface/TypesAndInterface";

const buildVerificationId = (seed: string) => {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 41 + seed.charCodeAt(i)) % 99999999;
  }
  const hex = Math.abs(h).toString(16).toUpperCase().padStart(8, "0");
  return `KC-2026-${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
};

export const DigitalCertificatesVault: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const courses = useAppSelector((state) => state.courses);
  const issued = user.issuedCertificates || [];

  const [selectedCert, setSelectedCert] =
    useState<DigitalCertificateRecord | null>(null);
  const [verifyInput, setVerifyInput] = useState("");
  const [verifyResult, setVerifyResult] = useState<
    { valid: boolean; message: string; cert?: DigitalCertificateRecord } | null
  >(null);

  const pathway = useMemo(
    () => computePathwayProgress(user, courses),
    [user, courses]
  );

  const recipientName =
    `${user.firstName || "Knowledge City"} ${user.lastName || "Member"}`.trim();

  // Derive claimable certificates from user achievements
  const eligibleCertificates = useMemo<DigitalCertificateRecord[]>(() => {
    const list: DigitalCertificateRecord[] = [];
    const uid = user.uniqueId || "member";

    // Pathway Readiness Credential (earned once the member reaches >= 25% pathway readiness)
    if (pathway.readinessPct >= 25) {
      list.push({
        id: `cert-pathway-charter-${pathway.track.id}`,
        verificationCode: buildVerificationId(`${uid}-charter-${pathway.track.id}`),
        title: `${pathway.track.name} Pathway Milestone`,
        category: "District",
        trackName: pathway.track.name,
        recipientName,
        issuedAt: new Date().toISOString(),
        scoreLabel: `${pathway.readinessPct}% Readiness`,
      });
    }

    (user.completedCourses || []).forEach((cid) => {
      const course = courses.find((c) => c.id === cid);
      list.push({
        id: `cert-course-${cid}`,
        verificationCode: buildVerificationId(`${uid}-course-${cid}`),
        title: `Course Completion: ${course?.title || cid.toUpperCase()}`,
        category: "Course",
        trackName: pathway.track.name,
        recipientName,
        issuedAt: new Date().toISOString(),
        scoreLabel: "100% Modules Completed",
      });
    });

    (user.passedTests || [])
      .filter((t) => t.percentage >= 70)
      .forEach((t) => {
        list.push({
          id: `cert-test-${t.testId}`,
          verificationCode: buildVerificationId(`${uid}-test-${t.testId}`),
          title: `Reflections Mastery: ${t.testId.toUpperCase()}`,
          category: "Assessment",
          trackName: pathway.track.name,
          recipientName,
          issuedAt: t.passedAt || new Date().toISOString(),
          scoreLabel: `${t.percentage}% Verified Score`,
        });
      });

    pathway.stages
      .filter((s) => s.status === "completed")
      .forEach((s) => {
        list.push({
          id: `cert-district-${pathway.track.id}-${s.stageId}`,
          verificationCode: buildVerificationId(
            `${uid}-${pathway.track.id}-${s.stageId}`
          ),
          title: `District Mastery: ${s.districtName}`,
          category: "District",
          trackName: pathway.track.name,
          recipientName,
          issuedAt: new Date().toISOString(),
          scoreLabel: `Year ${s.yearNumber} Completed`,
        });
      });

    return list;
  }, [user, courses, pathway, recipientName]);

  const unclaimed = useMemo(
    () =>
      eligibleCertificates.filter(
        (cand) => !issued.some((i) => i.id === cand.id)
      ),
    [eligibleCertificates, issued]
  );

  const handleClaim = (cert: DigitalCertificateRecord) => {
    dispatch(issueCertificateState(cert));
    setSelectedCert(cert);
    triggerAppAndPushNotification({
      title: "Digital Certificate Issued",
      message: `${cert.title} · Verification ID: ${cert.verificationCode}`,
      category: "course",
      type: "success",
      actionRoute: "CareerHubScreen",
      actionParams: { initialTab: "credentials" },
    });
  };

  const handleCopyLinkedIn = async (cert: DigitalCertificateRecord) => {
    const text = `${cert.title} | Issued by Knowledge City | Credential ID: ${cert.verificationCode}`;
    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function"
      ) {
        await navigator.clipboard.writeText(text);
      }
      Toast.show({
        type: "success",
        text1: "LinkedIn Credential Copied",
        text2: `ID ${cert.verificationCode} ready to paste under Licenses & Certifications.`,
      });
    } catch {
      Toast.show({
        type: "info",
        text1: "Credential ID",
        text2: cert.verificationCode,
      });
    }
  };

  const handleVerifyLookup = () => {
    const clean = verifyInput.trim().toUpperCase();
    if (!clean) return;
    const match = issued.find(
      (c) => c.verificationCode.toUpperCase() === clean
    );
    if (match) {
      setVerifyResult({
        valid: true,
        message: `Verified authentic for ${match.recipientName} — "${match.title}"`,
        cert: match,
      });
    } else {
      setVerifyResult({
        valid: false,
        message: `No issued certificate matched ID "${clean}". Claim a badge above to verify it live.`,
      });
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBadge}>
          <Ionicons name="ribbon-outline" size={20} color="#B45309" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>VERIFIABLE OPEN BADGES</Text>
          <Text style={styles.title}>Digital Certificates Vault</Text>
        </View>
        <View style={styles.countPill}>
          <Text style={styles.countPillText}>{issued.length} Issued</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Earn tamper-evident Knowledge City credentials with unique verification
        codes as you complete courses, Reflections tests (≥ 70%), Coding Labs,
        and Capstones.
      </Text>

      {/* Unclaimed Eligible Certificates */}
      {unclaimed.length > 0 && (
        <View style={styles.unclaimedBox}>
          <Text style={styles.sectionHeading}>
            Ready to Claim ({unclaimed.length})
          </Text>
          {unclaimed.map((cert) => (
            <View key={cert.id} style={styles.claimRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.claimTitle}>{cert.title}</Text>
                <Text style={styles.claimSub}>
                  {cert.category} · {cert.scoreLabel}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.claimBtn}
                onPress={() => handleClaim(cert)}
              >
                <Text style={styles.claimBtnText}>Claim</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Issued Vault */}
      <Text style={styles.sectionHeading}>Your Issued Credentials</Text>
      {issued.length > 0 ? (
        <View style={styles.vaultList}>
          {issued.map((cert) => (
            <TouchableOpacity
              key={cert.id}
              style={styles.certCard}
              onPress={() => setSelectedCert(cert)}
            >
              <View style={styles.certSeal}>
                <Ionicons name="shield-checkmark" size={20} color="#B45309" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.certTitle}>{cert.title}</Text>
                <Text style={styles.certMeta}>
                  {cert.category} · {cert.verificationCode}
                </Text>
                {cert.scoreLabel && (
                  <Text style={styles.certScore}>{cert.scoreLabel}</Text>
                )}
              </View>
              <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <Text style={styles.emptyText}>
          Claim an eligible credential above or pass a Coding Lab / Capstone to
          populate your vault.
        </Text>
      )}

      {/* Credential ID Verifier */}
      <View style={styles.verifyBox}>
        <Text style={styles.verifyHeading}>Verify a Credential ID</Text>
        <View style={styles.verifyRow}>
          <TextInput
            style={styles.verifyInput}
            autoCapitalize="characters"
            value={verifyInput}
            onChangeText={(txt: string) => setVerifyInput(txt)}
            placeholder="e.g., KC-2026-XXXX-YYYY"
            placeholderTextColor="#94A3B8"
          />
          <TouchableOpacity
            style={styles.verifyBtn}
            onPress={handleVerifyLookup}
          >
            <Text style={styles.verifyBtnText}>Verify</Text>
          </TouchableOpacity>
        </View>
        {verifyResult && (
          <View
            style={[
              styles.verifyBanner,
              verifyResult.valid
                ? styles.verifyBannerOk
                : styles.verifyBannerFail,
            ]}
          >
            <Ionicons
              name={verifyResult.valid ? "checkmark-circle" : "close-circle"}
              size={16}
              color={verifyResult.valid ? "#047857" : "#B91C1C"}
            />
            <Text
              style={[
                styles.verifyBannerText,
                { color: verifyResult.valid ? "#065F46" : "#991B1B" },
              ]}
            >
              {verifyResult.message}
            </Text>
          </View>
        )}
      </View>

      {/* Diploma Preview Modal */}
      <Modal
        visible={Boolean(selectedCert)}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedCert(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.diplomaCard}>
            <View style={styles.diplomaInner}>
              <TouchableOpacity
                style={styles.closeIcon}
                onPress={() => setSelectedCert(null)}
              >
                <Ionicons name="close" size={20} color="#475569" />
              </TouchableOpacity>

              <View style={styles.diplomaSeal}>
                <Ionicons name="ribbon" size={28} color="#B45309" />
              </View>
              <Text style={styles.diplomaOrg}>KNOWLEDGE CITY ACADEMY</Text>
              <Text style={styles.diplomaSubtitle}>
                VERIFIED CERTIFICATE OF ACHIEVEMENT
              </Text>

              <Text style={styles.diplomaPresented}>PRESENTED TO</Text>
              <Text style={styles.diplomaRecipient}>
                {selectedCert?.recipientName}
              </Text>

              <Text style={styles.diplomaAwardTitle}>
                {selectedCert?.title}
              </Text>
              <Text style={styles.diplomaTrack}>
                Track: {selectedCert?.trackName}
                {selectedCert?.scoreLabel
                  ? ` · ${selectedCert.scoreLabel}`
                  : ""}
              </Text>

              <View style={styles.diplomaFooter}>
                <View>
                  <Text style={styles.diplomaFootLbl}>VERIFICATION ID</Text>
                  <Text style={styles.diplomaFootVal}>
                    {selectedCert?.verificationCode}
                  </Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.diplomaFootLbl}>ISSUED</Text>
                  <Text style={styles.diplomaFootVal}>
                    {selectedCert
                      ? new Date(selectedCert.issuedAt).toLocaleDateString()
                      : ""}
                  </Text>
                </View>
              </View>

              {selectedCert && (
                <TouchableOpacity
                  style={styles.linkedinBtn}
                  onPress={() => handleCopyLinkedIn(selectedCert)}
                >
                  <Ionicons name="logo-linkedin" size={16} color="#FFFFFF" />
                  <Text style={styles.linkedinBtnText}>
                    Copy for LinkedIn Credentials
                  </Text>
                </TouchableOpacity>
              )}
            </View>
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
    backgroundColor: "#FEF3C7",
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "700",
    color: "#B45309",
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  countPill: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  countPillText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#92400E",
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: "#475569",
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 8,
  },
  unclaimedBox: {
    backgroundColor: "#FFFBEB",
    borderRadius: 13,
    padding: 12,
    borderWidth: 1,
    borderColor: "#FDE68A",
    marginBottom: 14,
    gap: 8,
  },
  claimRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FFFFFF",
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FEF3C7",
  },
  claimTitle: {
    fontSize: 12.5,
    fontWeight: "700",
    color: "#0F172A",
  },
  claimSub: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
  },
  claimBtn: {
    backgroundColor: "#B45309",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  claimBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },
  vaultList: {
    gap: 8,
    marginBottom: 14,
  },
  certCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  certSeal: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FEF3C7",
    alignItems: "center",
    justifyContent: "center",
  },
  certTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#0F172A",
  },
  certMeta: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
  },
  certScore: {
    fontSize: 11,
    fontWeight: "700",
    color: "#047857",
    marginTop: 2,
  },
  emptyText: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 12,
  },
  verifyBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 8,
  },
  verifyHeading: {
    fontSize: 12,
    fontWeight: "800",
    color: "#334155",
  },
  verifyRow: {
    flexDirection: "row",
    gap: 8,
  },
  verifyInput: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 12,
    color: "#0F172A",
  },
  verifyBtn: {
    backgroundColor: "#0F172A",
    paddingHorizontal: 14,
    borderRadius: 9,
    justifyContent: "center",
  },
  verifyBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  verifyBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    padding: 9,
    borderRadius: 9,
  },
  verifyBannerOk: {
    backgroundColor: "#ECFDF5",
  },
  verifyBannerFail: {
    backgroundColor: "#FEF2F2",
  },
  verifyBannerText: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.65)",
    justifyContent: "center",
    padding: 18,
  },
  diplomaCard: {
    backgroundColor: "#FFFDF7",
    borderRadius: 18,
    padding: 8,
    borderWidth: 2,
    borderColor: "#D97706",
  },
  diplomaInner: {
    borderWidth: 1,
    borderColor: "#FCD34D",
    borderRadius: 12,
    padding: 18,
    alignItems: "center",
  },
  closeIcon: {
    position: "absolute",
    right: 10,
    top: 10,
    padding: 4,
  },
  diplomaSeal: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FEF3C7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  diplomaOrg: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.4,
    color: "#92400E",
  },
  diplomaSubtitle: {
    fontSize: 10,
    fontWeight: "700",
    color: "#64748B",
    marginTop: 2,
  },
  diplomaPresented: {
    fontSize: 10,
    fontWeight: "700",
    color: "#94A3B8",
    marginTop: 14,
  },
  diplomaRecipient: {
    fontSize: 21,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 4,
    textAlign: "center",
  },
  diplomaAwardTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#1E3A8A",
    marginTop: 10,
    textAlign: "center",
  },
  diplomaTrack: {
    fontSize: 12,
    color: "#475569",
    marginTop: 4,
    textAlign: "center",
  },
  diplomaFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    marginTop: 16,
    paddingTop: 12,
  },
  diplomaFootLbl: {
    fontSize: 9.5,
    fontWeight: "700",
    color: "#94A3B8",
  },
  diplomaFootVal: {
    fontSize: 11.5,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 2,
  },
  linkedinBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#0A66C2",
    width: "100%",
    paddingVertical: 12,
    borderRadius: 11,
    marginTop: 16,
  },
  linkedinBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});
