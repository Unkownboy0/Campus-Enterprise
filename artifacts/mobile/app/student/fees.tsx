import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

const FEE_SUMMARY = { total: 85000, paid: 50000, pending: 35000, dueDate: "15 Jan 2026" };

const PAYMENT_HISTORY = [
  { id: "TXN001", date: "10 Aug 2025", amount: 30000, mode: "Online", status: "paid", desc: "Term I Fee" },
  { id: "TXN002", date: "12 Sep 2025", amount: 20000, mode: "DD", status: "paid", desc: "Hostel Fee" },
  { id: "TXN003", date: "Pending", amount: 35000, mode: "–", status: "pending", desc: "Term II Fee" },
];

const SCHOLARSHIPS = [
  { name: "Tamil Nadu Government Scholarship", amount: 25000, status: "approved", type: "Government" },
  { name: "Merit Scholarship", amount: 5000, status: "pending", type: "College" },
];

export default function StudentFees() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<"fees" | "scholarship">("fees");
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const paidPct = Math.round((FEE_SUMMARY.paid / FEE_SUMMARY.total) * 100);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.navy }]}>
        <Text style={styles.title}>Fees & Finance</Text>
        <Text style={styles.subtitle}>Academic Year 2025-26</Text>
      </View>

      <View style={[styles.tabRow, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        {(["fees", "scholarship"] as const).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[styles.tabBtn, tab === t && [styles.tabActive, { borderBottomColor: colors.primary }]]}>
            <Text style={[styles.tabLabel, { color: tab === t ? colors.primary : colors.mutedForeground }]}>
              {t === "fees" ? "Fee Details" : "Scholarships"}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 90 }} showsVerticalScrollIndicator={false}>
        {tab === "fees" ? (
          <>
            {/* Summary card */}
            <View style={[styles.summaryCard, { backgroundColor: colors.navy }]}>
              <View style={styles.summaryRow}>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Total Fee</Text>
                  <Text style={styles.summaryVal}>₹{FEE_SUMMARY.total.toLocaleString()}</Text>
                </View>
                <View style={[styles.divider]} />
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Paid</Text>
                  <Text style={[styles.summaryVal, { color: "#6EE7B7" }]}>₹{FEE_SUMMARY.paid.toLocaleString()}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Pending</Text>
                  <Text style={[styles.summaryVal, { color: "#FCA5A5" }]}>₹{FEE_SUMMARY.pending.toLocaleString()}</Text>
                </View>
              </View>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: `${paidPct}%` as any }]} />
              </View>
              <Text style={styles.progressLabel}>{paidPct}% paid · Due: {FEE_SUMMARY.dueDate}</Text>
            </View>

            {/* Due alert */}
            {FEE_SUMMARY.pending > 0 && (
              <View style={[styles.alertCard, { backgroundColor: colors.destructive + "15", borderColor: colors.destructive + "40" }]}>
                <Feather name="alert-circle" size={18} color={colors.destructive} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.alertTitle, { color: colors.destructive }]}>Payment Due</Text>
                  <Text style={[styles.alertBody, { color: colors.mutedForeground }]}>₹{FEE_SUMMARY.pending.toLocaleString()} due by {FEE_SUMMARY.dueDate}</Text>
                </View>
                <Pressable style={[styles.payBtn, { backgroundColor: colors.destructive }]}>
                  <Text style={styles.payBtnText}>Pay Now</Text>
                </Pressable>
              </View>
            )}

            {/* Transaction history */}
            <Text style={[styles.sectionHeader, { color: colors.foreground }]}>Payment History</Text>
            {PAYMENT_HISTORY.map((p) => (
              <View key={p.id} style={[styles.txnCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={[styles.txnIcon, { backgroundColor: p.status === "paid" ? colors.success + "20" : colors.warning + "20" }]}>
                  <Feather name={p.status === "paid" ? "check-circle" : "clock"} size={18} color={p.status === "paid" ? colors.success : colors.warning} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.txnDesc, { color: colors.foreground }]}>{p.desc}</Text>
                  <Text style={[styles.txnMeta, { color: colors.mutedForeground }]}>{p.date} · {p.mode} · {p.id}</Text>
                </View>
                <View>
                  <Text style={[styles.txnAmt, { color: p.status === "paid" ? colors.success : colors.warning }]}>₹{p.amount.toLocaleString()}</Text>
                  <View style={[styles.txnStatus, { backgroundColor: p.status === "paid" ? colors.success + "20" : colors.warning + "20" }]}>
                    <Text style={[styles.txnStatusText, { color: p.status === "paid" ? colors.success : colors.warning }]}>
                      {p.status === "paid" ? "Paid" : "Pending"}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        ) : (
          <>
            <Text style={[styles.sectionHeader, { color: colors.foreground }]}>Active Scholarships</Text>
            {SCHOLARSHIPS.map((s, i) => (
              <View key={i} style={[styles.scholarCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.scholarRow}>
                  <View style={[styles.scholarIcon, { backgroundColor: colors.primary + "20" }]}>
                    <Feather name="award" size={20} color={colors.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.scholarName, { color: colors.foreground }]}>{s.name}</Text>
                    <Text style={[styles.scholarType, { color: colors.mutedForeground }]}>{s.type} Scheme</Text>
                    <Text style={[styles.scholarAmt, { color: colors.primary }]}>₹{s.amount.toLocaleString()} / year</Text>
                  </View>
                  <View style={[styles.scholarStatus, { backgroundColor: s.status === "approved" ? colors.success + "20" : colors.warning + "20" }]}>
                    <Text style={[styles.scholarStatusText, { color: s.status === "approved" ? colors.success : colors.warning }]}>
                      {s.status === "approved" ? "Approved" : "Pending"}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  title: { fontSize: 22, color: "#FFF", fontFamily: "Inter_700Bold" },
  subtitle: { fontSize: 13, color: "#93C5FD", fontFamily: "Inter_400Regular", marginTop: 2 },
  tabRow: { flexDirection: "row", borderBottomWidth: 1 },
  tabBtn: { flex: 1, paddingVertical: 14, alignItems: "center", borderBottomWidth: 2, borderBottomColor: "transparent" },
  tabActive: {},
  tabLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  summaryCard: { borderRadius: 16, padding: 20, marginBottom: 12 },
  summaryRow: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  summaryItem: { flex: 1, alignItems: "center" },
  summaryLabel: { color: "#93C5FD", fontSize: 12, fontFamily: "Inter_500Medium", marginBottom: 4 },
  summaryVal: { color: "#FFF", fontSize: 18, fontFamily: "Inter_700Bold" },
  divider: { width: 1, height: 36, backgroundColor: "#FFFFFF22" },
  progressBg: { height: 8, backgroundColor: "#FFFFFF22", borderRadius: 4, overflow: "hidden", marginBottom: 8 },
  progressFill: { height: 8, backgroundColor: "#6EE7B7", borderRadius: 4 },
  progressLabel: { color: "#FFFFFF99", fontSize: 12, fontFamily: "Inter_400Regular", textAlign: "center" },
  alertCard: { borderRadius: 12, borderWidth: 1, padding: 14, flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  alertTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  alertBody: { fontSize: 12, fontFamily: "Inter_400Regular" },
  payBtn: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  payBtnText: { color: "#FFF", fontSize: 12, fontFamily: "Inter_600SemiBold" },
  sectionHeader: { fontSize: 16, fontFamily: "Inter_700Bold", marginBottom: 10 },
  txnCard: { flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 12, borderWidth: 1, padding: 12, marginBottom: 8 },
  txnIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  txnDesc: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  txnMeta: { fontSize: 11, fontFamily: "Inter_400Regular" },
  txnAmt: { fontSize: 15, fontFamily: "Inter_700Bold", textAlign: "right", marginBottom: 4 },
  txnStatus: { borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, alignSelf: "flex-end" },
  txnStatusText: { fontSize: 10, fontFamily: "Inter_600SemiBold" },
  scholarCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10 },
  scholarRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  scholarIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  scholarName: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  scholarType: { fontSize: 11, fontFamily: "Inter_400Regular", marginBottom: 4 },
  scholarAmt: { fontSize: 14, fontFamily: "Inter_700Bold" },
  scholarStatus: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  scholarStatusText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
});
