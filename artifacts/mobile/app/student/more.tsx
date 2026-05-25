import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth, StudentUser } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const MENU_ITEMS = [
  { icon: "file-text", label: "Bonafide Certificate", desc: "Request official certificate", color: "#1565C0" },
  { icon: "calendar", label: "Leave Request", desc: "Apply for leave", color: "#7C3AED" },
  { icon: "alert-circle", label: "Submit Complaint", desc: "Report issues", color: "#DC2626" },
  { icon: "book", label: "Study Materials", desc: "Notes & resources", color: "#0EA5E9" },
  { icon: "briefcase", label: "Placement Updates", desc: "Job & internship news", color: "#059669" },
  { icon: "message-circle", label: "AI Assistant", desc: "Ask about your academics", color: "#D97706" },
];

export default function StudentMore() {
  const { user, logout } = useAuth();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const student = user as StudentUser;
  const [showComplaint, setShowComplaint] = useState(false);
  const [complaint, setComplaint] = useState("");
  const [complaintType, setComplaintType] = useState("Classroom Issue");
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleMenuPress = (label: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (label === "Submit Complaint") { setShowComplaint(true); return; }
    if (label === "Leave Request" || label === "Bonafide Certificate") {
      Alert.alert("Request Submitted", "Your request has been submitted and will be processed within 2-3 working days.");
      return;
    }
    Alert.alert("Coming Soon", `${label} will be available in the next update.`);
  };

  const submitComplaint = () => {
    if (!complaint.trim()) { Alert.alert("Error", "Please describe your complaint."); return; }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("Complaint Submitted", "Your complaint has been submitted. Tracking ID: CMP2025001");
    setComplaint("");
    setShowComplaint(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.navy }]}>
        <View style={styles.profileRow}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>{student?.avatar ?? "S"}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{student?.name}</Text>
            <Text style={styles.meta}>{student?.registerNumber} · {student?.department?.split(" ")[0]}</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 90 }} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {[
            ["Register No.", student?.registerNumber],
            ["Course", student?.course],
            ["Semester", `${student?.semester} · Section ${student?.section}`],
            ["Batch", student?.batch],
            ["Phone", student?.phone],
          ].map(([k, v]) => (
            <View key={k} style={[styles.profileRow2, { borderBottomColor: colors.border }]}>
              <Text style={[styles.profileKey, { color: colors.mutedForeground }]}>{k}</Text>
              <Text style={[styles.profileVal, { color: colors.foreground }]}>{v}</Text>
            </View>
          ))}
        </View>

        {showComplaint && (
          <View style={[styles.complaintCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.complaintTitle, { color: colors.foreground }]}>Submit Complaint</Text>
            <View style={styles.typeRow}>
              {["Classroom Issue", "Hostel Food", "Infrastructure", "Transport", "Faculty Issue"].map((t) => (
                <Pressable
                  key={t}
                  onPress={() => setComplaintType(t)}
                  style={[styles.typeChip, { backgroundColor: complaintType === t ? colors.primary : colors.muted, borderColor: complaintType === t ? colors.primary : colors.border }]}
                >
                  <Text style={[styles.typeChipText, { color: complaintType === t ? "#FFF" : colors.mutedForeground }]}>{t}</Text>
                </Pressable>
              ))}
            </View>
            <TextInput
              value={complaint}
              onChangeText={setComplaint}
              placeholder="Describe your complaint..."
              placeholderTextColor={colors.mutedForeground}
              multiline
              numberOfLines={4}
              style={[styles.complaintInput, { backgroundColor: colors.muted, color: colors.foreground, borderColor: colors.border }]}
            />
            <View style={styles.complaintBtns}>
              <Pressable onPress={() => setShowComplaint(false)} style={[styles.cancelBtn, { borderColor: colors.border }]}>
                <Text style={[styles.cancelBtnText, { color: colors.mutedForeground }]}>Cancel</Text>
              </Pressable>
              <Pressable onPress={submitComplaint} style={[styles.submitBtn, { backgroundColor: colors.primary }]}>
                <Text style={styles.submitBtnText}>Submit</Text>
              </Pressable>
            </View>
          </View>
        )}

        <Text style={[styles.sectionHeader, { color: colors.foreground }]}>Quick Actions</Text>
        <View style={styles.menuGrid}>
          {MENU_ITEMS.map((item) => (
            <Pressable
              key={item.label}
              onPress={() => handleMenuPress(item.label)}
              style={({ pressed }) => [styles.menuCard, { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.7 : 1 }]}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.color + "20" }]}>
                <Feather name={item.icon as any} size={20} color={item.color} />
              </View>
              <Text style={[styles.menuLabel, { color: colors.foreground }]}>{item.label}</Text>
              <Text style={[styles.menuDesc, { color: colors.mutedForeground }]}>{item.desc}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={async () => { await logout(); }}
          style={[styles.logoutBtn, { borderColor: colors.destructive + "50" }]}
        >
          <Feather name="log-out" size={18} color={colors.destructive} />
          <Text style={[styles.logoutText, { color: colors.destructive }]}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingBottom: 20 },
  profileRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: { width: 52, height: 52, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#FFF", fontSize: 18, fontFamily: "Inter_700Bold" },
  name: { color: "#FFF", fontSize: 18, fontFamily: "Inter_700Bold" },
  meta: { color: "#93C5FD", fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  profileCard: { borderRadius: 14, borderWidth: 1, marginBottom: 16, overflow: "hidden" },
  profileRow2: { flexDirection: "row", justifyContent: "space-between", padding: 12, borderBottomWidth: 1 },
  profileKey: { fontSize: 12, fontFamily: "Inter_500Medium" },
  profileVal: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  sectionHeader: { fontSize: 16, fontFamily: "Inter_700Bold", marginBottom: 12 },
  menuGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 20 },
  menuCard: { width: "47%", borderRadius: 14, borderWidth: 1, padding: 14, gap: 8 },
  menuIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  menuLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  menuDesc: { fontSize: 11, fontFamily: "Inter_400Regular" },
  logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, borderRadius: 12, borderWidth: 1, paddingVertical: 14 },
  logoutText: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  complaintCard: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 16 },
  complaintTitle: { fontSize: 16, fontFamily: "Inter_700Bold", marginBottom: 12 },
  typeRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 12 },
  typeChip: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6 },
  typeChipText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  complaintInput: { borderRadius: 10, borderWidth: 1, padding: 12, fontSize: 14, fontFamily: "Inter_400Regular", textAlignVertical: "top", minHeight: 80, marginBottom: 12 },
  complaintBtns: { flexDirection: "row", gap: 10 },
  cancelBtn: { flex: 1, borderRadius: 10, borderWidth: 1, paddingVertical: 10, alignItems: "center" },
  cancelBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  submitBtn: { flex: 1, borderRadius: 10, paddingVertical: 10, alignItems: "center" },
  submitBtnText: { color: "#FFF", fontSize: 14, fontFamily: "Inter_600SemiBold" },
});
