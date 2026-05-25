import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

type Status = "P" | "A" | "L";

const CURRENT_CLASS = { subject: "Computer Networks", section: "CSE-B", time: "9:00 - 10:00", room: "CSE-302", semester: 5 };

const STUDENTS: { id: string; name: string; regNo: string }[] = [
  { id: "1", name: "Arun Raj M", regNo: "22CS011" },
  { id: "2", name: "Priya Devi S", regNo: "22CS012" },
  { id: "3", name: "Karthik R", regNo: "22CS013" },
  { id: "4", name: "Deepika V", regNo: "22CS014" },
  { id: "5", name: "Muthu Kumar", regNo: "22CS015" },
  { id: "6", name: "Saranya N", regNo: "22CS016" },
  { id: "7", name: "Vignesh P", regNo: "22CS017" },
  { id: "8", name: "Anitha M", regNo: "22CS018" },
  { id: "9", name: "Manikandan K", regNo: "22CS019" },
  { id: "10", name: "Swetha L", regNo: "22CS020" },
  { id: "11", name: "Bharath S", regNo: "22CS021" },
  { id: "12", name: "Nithya R", regNo: "22CS022" },
  { id: "13", name: "Prashanth V", regNo: "22CS023" },
  { id: "14", name: "Kavitha M", regNo: "22CS024" },
  { id: "15", name: "Dinesh K", regNo: "22CS025" },
  { id: "16", name: "Lavanya P", regNo: "22CS026" },
  { id: "17", name: "Ramesh T", regNo: "22CS027" },
  { id: "18", name: "Sindhu B", regNo: "22CS028" },
  { id: "19", name: "Ganesh A", regNo: "22CS029" },
  { id: "20", name: "Meena S", regNo: "22CS030" },
];

export default function FacultyAttendance() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [attendance, setAttendance] = useState<Record<string, Status>>(() =>
    Object.fromEntries(STUDENTS.map((s) => [s.id, "P" as Status]))
  );
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const presentCount = Object.values(attendance).filter((v) => v === "P").length;
  const absentCount = Object.values(attendance).filter((v) => v === "A").length;
  const lateCount = Object.values(attendance).filter((v) => v === "L").length;

  const toggle = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setAttendance((prev) => {
      const cur = prev[id];
      const next: Status = cur === "P" ? "A" : cur === "A" ? "L" : "P";
      return { ...prev, [id]: next };
    });
  };

  const markAllPresent = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setAttendance(Object.fromEntries(STUDENTS.map((s) => [s.id, "P" as Status])));
  };

  const handleSubmit = () => {
    Alert.alert(
      "Submit Attendance",
      `Present: ${presentCount}  Absent: ${absentCount}  Late: ${lateCount}\n\nSubmit attendance for ${CURRENT_CLASS.subject} - ${CURRENT_CLASS.section}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Submit",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            setSubmitted(true);
          },
        },
      ]
    );
  };

  const filtered = STUDENTS.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.regNo.toLowerCase().includes(search.toLowerCase())
  );

  if (submitted) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, alignItems: "center", justifyContent: "center", padding: 32 }}>
        <View style={[styles.successIcon, { backgroundColor: colors.success + "20" }]}>
          <Feather name="check-circle" size={48} color={colors.success} />
        </View>
        <Text style={[styles.successTitle, { color: colors.foreground }]}>Attendance Submitted!</Text>
        <Text style={[styles.successSub, { color: colors.mutedForeground }]}>
          {CURRENT_CLASS.subject} · {CURRENT_CLASS.section}{"\n"}
          Present: {presentCount} · Absent: {absentCount} · Late: {lateCount}
        </Text>
        <Pressable onPress={() => setSubmitted(false)} style={[styles.newBtn, { backgroundColor: colors.primary }]}>
          <Text style={styles.newBtnText}>New Session</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.navy }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.subject}>{CURRENT_CLASS.subject}</Text>
            <Text style={styles.meta}>{CURRENT_CLASS.section} · {CURRENT_CLASS.room} · {CURRENT_CLASS.time}</Text>
          </View>
          <View style={[styles.autoChip, { backgroundColor: "#FFFFFF22" }]}>
            <Feather name="zap" size={12} color="#F59E0B" />
            <Text style={styles.autoText}>Auto-loaded</Text>
          </View>
        </View>

        {/* Counts */}
        <View style={styles.countsRow}>
          {[
            { label: "Total", value: STUDENTS.length, color: "#93C5FD" },
            { label: "Present", value: presentCount, color: "#6EE7B7" },
            { label: "Absent", value: absentCount, color: "#FCA5A5" },
            { label: "Late", value: lateCount, color: "#FDE68A" },
          ].map((c) => (
            <View key={c.label} style={[styles.countBox, { backgroundColor: "#FFFFFF15" }]}>
              <Text style={[styles.countVal, { color: c.color }]}>{c.value}</Text>
              <Text style={styles.countLabel}>{c.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Search + bulk action */}
      <View style={[styles.toolbar, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={[styles.searchBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <Feather name="search" size={14} color={colors.mutedForeground} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search student..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.searchInput, { color: colors.foreground }]}
          />
        </View>
        <Pressable onPress={markAllPresent} style={[styles.allPresentBtn, { backgroundColor: colors.success + "20", borderColor: colors.success + "40" }]}>
          <Feather name="users" size={14} color={colors.success} />
          <Text style={[styles.allPresentText, { color: colors.success }]}>All Present</Text>
        </Pressable>
      </View>

      {/* Legend */}
      <View style={[styles.legend, { backgroundColor: colors.surfaceSecondary ?? colors.background }]}>
        {[["P", colors.success, "Present"], ["A", colors.destructive, "Absent"], ["L", colors.warning, "Late"]].map(([k, c, l]) => (
          <View key={k as string} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: c as string }]} />
            <Text style={[styles.legendLabel, { color: colors.mutedForeground }]}>{l as string}</Text>
          </View>
        ))}
        <Text style={[styles.legendHint, { color: colors.mutedForeground }]}>Tap to toggle</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 100 }} showsVerticalScrollIndicator={false}>
        {filtered.map((student) => {
          const status = attendance[student.id];
          const statusColor = status === "P" ? colors.success : status === "A" ? colors.destructive : colors.warning;
          const statusLabel = status === "P" ? "Present" : status === "A" ? "Absent" : "Late";
          return (
            <Pressable
              key={student.id}
              onPress={() => toggle(student.id)}
              style={({ pressed }) => [
                styles.studentRow,
                {
                  backgroundColor: colors.card,
                  borderBottomColor: colors.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <View style={[styles.studentAvatar, { backgroundColor: statusColor + "20" }]}>
                <Text style={[styles.studentAvatarText, { color: statusColor }]}>
                  {student.name.charAt(0)}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.studentName, { color: colors.foreground }]}>{student.name}</Text>
                <Text style={[styles.studentReg, { color: colors.mutedForeground }]}>{student.regNo}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: statusColor + "20", borderColor: statusColor + "40" }]}>
                <Text style={[styles.statusText, { color: statusColor }]}>{statusLabel}</Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Submit button */}
      <View style={[styles.submitContainer, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + 12 }]}>
        <Pressable onPress={handleSubmit} style={[styles.submitBtn, { backgroundColor: colors.primary }]}>
          <Feather name="send" size={18} color="#FFF" />
          <Text style={styles.submitText}>Submit · {presentCount}P {absentCount}A {lateCount}L</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 },
  subject: { fontSize: 20, color: "#FFF", fontFamily: "Inter_700Bold" },
  meta: { fontSize: 12, color: "#93C5FD", fontFamily: "Inter_400Regular", marginTop: 2 },
  autoChip: { flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  autoText: { color: "#F59E0B", fontSize: 11, fontFamily: "Inter_600SemiBold" },
  countsRow: { flexDirection: "row", gap: 8 },
  countBox: { flex: 1, borderRadius: 10, padding: 10, alignItems: "center" },
  countVal: { fontSize: 20, fontFamily: "Inter_700Bold" },
  countLabel: { color: "#FFFFFF88", fontSize: 10, fontFamily: "Inter_500Medium", marginTop: 2 },
  toolbar: { flexDirection: "row", alignItems: "center", padding: 12, gap: 10, borderBottomWidth: 1 },
  searchBox: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  searchInput: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular" },
  allPresentBtn: { flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  allPresentText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  legend: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 8, gap: 16 },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  legendHint: { marginLeft: "auto", fontSize: 11, fontFamily: "Inter_400Regular", fontStyle: "italic" },
  studentRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, gap: 12 },
  studentAvatar: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  studentAvatarText: { fontSize: 16, fontFamily: "Inter_700Bold" },
  studentName: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  studentReg: { fontSize: 12, fontFamily: "Inter_400Regular" },
  statusBadge: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  submitContainer: { borderTopWidth: 1, padding: 12 },
  submitBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, borderRadius: 14, paddingVertical: 14 },
  submitText: { color: "#FFF", fontSize: 16, fontFamily: "Inter_700Bold" },
  successIcon: { width: 96, height: 96, borderRadius: 32, alignItems: "center", justifyContent: "center", marginBottom: 20 },
  successTitle: { fontSize: 24, fontFamily: "Inter_700Bold", marginBottom: 8 },
  successSub: { fontSize: 14, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 22, marginBottom: 24 },
  newBtn: { borderRadius: 14, paddingHorizontal: 32, paddingVertical: 14 },
  newBtnText: { color: "#FFF", fontSize: 16, fontFamily: "Inter_700Bold" },
});
