import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth, StudentUser } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const SUBJECTS = [
  { code: "CS5001", name: "Data Structures", attendance: 80, minRequired: 75 },
  { code: "CS5002", name: "Computer Networks", attendance: 72, minRequired: 75 },
  { code: "CS5003", name: "Database Management", attendance: 88, minRequired: 75 },
  { code: "CS5004", name: "Web Technologies", attendance: 75, minRequired: 75 },
  { code: "CS5005", name: "Operating Systems", attendance: 65, minRequired: 75 },
  { code: "HS5001", name: "Soft Skills", attendance: 92, minRequired: 75 },
];

const TODAY_TIMETABLE = [
  { time: "8:00 - 9:00", subject: "Data Structures", room: "CSE-301", faculty: "Dr. Priya Sharma", status: "done" },
  { time: "9:00 - 10:00", subject: "Computer Networks", room: "CSE-302", faculty: "Dr. Kumar", status: "current" },
  { time: "10:15 - 11:15", subject: "Database Management", room: "CSE-Lab", faculty: "Mr. Rajan", status: "upcoming" },
  { time: "11:15 - 12:15", subject: "Web Technologies", room: "CSE-301", faculty: "Dr. Priya Sharma", status: "upcoming" },
];

const NOTIFICATIONS = [
  { id: "1", title: "Attendance Warning", body: "OS attendance below 75% — 65%", type: "warning", time: "2h ago" },
  { id: "2", title: "Fee Due", body: "Term fee ₹35,000 due by Jan 15", type: "error", time: "1d ago" },
  { id: "3", title: "Assignment", body: "DS Assignment 3 uploaded", type: "info", time: "2d ago" },
];

function StatPill({ label, value, color, colors }: { label: string; value: string; color: string; colors: ReturnType<typeof import("@/hooks/useColors").useColors> }) {
  return (
    <View style={[sp.pill, { backgroundColor: colors.card }]}>
      <Text style={[sp.value, { color }]}>{value}</Text>
      <Text style={[sp.label, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}
const sp = StyleSheet.create({
  pill: { flex: 1, borderRadius: 14, padding: 14, alignItems: "center", shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  value: { fontSize: 20, fontFamily: "Inter_700Bold", marginBottom: 2 },
  label: { fontSize: 11, fontFamily: "Inter_500Medium", textAlign: "center" },
});

function AttendanceRing({ pct, colors }: { pct: number; colors: ReturnType<typeof import("@/hooks/useColors").useColors> }) {
  const color = pct >= 75 ? colors.success : pct >= 65 ? colors.warning : colors.destructive;
  return (
    <View style={[ar.ring, { borderColor: color + "30", backgroundColor: color + "12" }]}>
      <Text style={[ar.pct, { color }]}>{pct}%</Text>
      <Text style={[ar.sub, { color: colors.mutedForeground }]}>Overall</Text>
    </View>
  );
}
const ar = StyleSheet.create({
  ring: { width: 90, height: 90, borderRadius: 45, borderWidth: 4, alignItems: "center", justifyContent: "center" },
  pct: { fontSize: 22, fontFamily: "Inter_700Bold" },
  sub: { fontSize: 11, fontFamily: "Inter_400Regular" },
});

export default function StudentDashboard() {
  const { user } = useAuth();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  const student = user as StudentUser;

  const overallAttendance = Math.round(SUBJECTS.reduce((s, x) => s + x.attendance, 0) / SUBJECTS.length);
  const lowAttendance = SUBJECTS.filter((s) => s.attendance < 75);
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 800); };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.navy }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.name}>{student?.name?.split(" ")[0] ?? "Student"}</Text>
          </View>
          <Pressable style={[styles.notifBtn, { backgroundColor: "#FFFFFF22" }]}>
            <Feather name="bell" size={20} color="#FFF" />
            <View style={styles.notifDot} />
          </Pressable>
        </View>
        <View style={styles.headerMeta}>
          <View style={styles.metaChip}>
            <Text style={styles.metaText}>{student?.registerNumber}</Text>
          </View>
          <View style={styles.metaChip}>
            <Text style={styles.metaText}>{student?.department?.split(" ")[0] ?? "CSE"}</Text>
          </View>
          <View style={styles.metaChip}>
            <Text style={styles.metaText}>Sem {student?.semester} - {student?.section}</Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        {/* Attendance + Stats */}
        <View style={[styles.attCard, { backgroundColor: colors.card }]}>
          <View style={styles.attRow}>
            <AttendanceRing pct={overallAttendance} colors={colors} />
            <View style={{ flex: 1, paddingLeft: 16 }}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Attendance</Text>
              {lowAttendance.length > 0 && (
                <View style={[styles.alertBadge, { backgroundColor: colors.destructive + "20" }]}>
                  <Feather name="alert-triangle" size={12} color={colors.destructive} />
                  <Text style={[styles.alertText, { color: colors.destructive }]}>
                    {lowAttendance.length} subject{lowAttendance.length > 1 ? "s" : ""} below 75%
                  </Text>
                </View>
              )}
              {lowAttendance.slice(0, 2).map((s) => (
                <Text key={s.code} style={[styles.lowSubject, { color: colors.mutedForeground }]}>
                  {s.name}: <Text style={{ color: colors.destructive, fontFamily: "Inter_600SemiBold" }}>{s.attendance}%</Text>
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <StatPill label="CGPA" value={student?.cgpa ?? "8.4"} color={colors.primary} colors={colors} />
          <StatPill label="Fees Due" value="₹35K" color={colors.destructive} colors={colors} />
          <StatPill label="Arrears" value="0" color={colors.success} colors={colors} />
        </View>

        {/* Today's Timetable */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeader, { color: colors.foreground }]}>Today's Schedule</Text>
          {TODAY_TIMETABLE.map((cls, i) => (
            <View
              key={i}
              style={[
                styles.classCard,
                { backgroundColor: cls.status === "current" ? colors.primary + "15" : colors.card, borderColor: cls.status === "current" ? colors.primary + "60" : colors.border },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.classSubject, { color: colors.foreground }]}>{cls.subject}</Text>
                <Text style={[styles.classMeta, { color: colors.mutedForeground }]}>{cls.faculty} · {cls.room}</Text>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={[styles.classTime, { color: cls.status === "current" ? colors.primary : colors.mutedForeground }]}>{cls.time}</Text>
                {cls.status === "current" && (
                  <View style={[styles.liveBadge, { backgroundColor: colors.primary }]}>
                    <Text style={styles.liveBadgeText}>NOW</Text>
                  </View>
                )}
                {cls.status === "done" && <Feather name="check-circle" size={14} color={colors.success} />}
              </View>
            </View>
          ))}
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={[styles.sectionHeader, { color: colors.foreground }]}>Notifications</Text>
          {NOTIFICATIONS.map((n) => (
            <View key={n.id} style={[styles.notifCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.notifIcon, { backgroundColor: n.type === "warning" ? colors.warning + "20" : n.type === "error" ? colors.destructive + "20" : colors.info + "20" }]}>
                <Feather
                  name={n.type === "warning" ? "alert-triangle" : n.type === "error" ? "dollar-sign" : "info"}
                  size={14}
                  color={n.type === "warning" ? colors.warning : n.type === "error" ? colors.destructive : colors.info}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.notifTitle, { color: colors.foreground }]}>{n.title}</Text>
                <Text style={[styles.notifBody, { color: colors.mutedForeground }]}>{n.body}</Text>
              </View>
              <Text style={[styles.notifTime, { color: colors.mutedForeground }]}>{n.time}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingBottom: 20 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  greeting: { fontSize: 14, color: "#93C5FD", fontFamily: "Inter_400Regular" },
  name: { fontSize: 24, color: "#FFFFFF", fontFamily: "Inter_700Bold", marginTop: 2 },
  notifBtn: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center", marginTop: 4 },
  notifDot: { position: "absolute", top: 8, right: 8, width: 8, height: 8, borderRadius: 4, backgroundColor: "#EF4444" },
  headerMeta: { flexDirection: "row", gap: 8, marginTop: 12, flexWrap: "wrap" },
  metaChip: { backgroundColor: "#FFFFFF22", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  metaText: { color: "#FFFFFF", fontSize: 12, fontFamily: "Inter_500Medium" },
  attCard: { margin: 16, borderRadius: 16, padding: 16, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  attRow: { flexDirection: "row", alignItems: "center" },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 8 },
  alertBadge: { flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, marginBottom: 8, alignSelf: "flex-start" },
  alertText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  lowSubject: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  statsRow: { flexDirection: "row", gap: 10, marginHorizontal: 16, marginBottom: 4 },
  section: { paddingHorizontal: 16, marginTop: 12 },
  sectionHeader: { fontSize: 16, fontFamily: "Inter_700Bold", marginBottom: 10 },
  classCard: { borderRadius: 12, borderWidth: 1, padding: 12, marginBottom: 8, flexDirection: "row", alignItems: "center" },
  classSubject: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  classMeta: { fontSize: 12, fontFamily: "Inter_400Regular" },
  classTime: { fontSize: 12, fontFamily: "Inter_600SemiBold", textAlign: "right", marginBottom: 4 },
  liveBadge: { borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  liveBadgeText: { color: "#FFF", fontSize: 10, fontFamily: "Inter_700Bold" },
  notifCard: { flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 12, borderWidth: 1, padding: 12, marginBottom: 8 },
  notifIcon: { width: 32, height: 32, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  notifTitle: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  notifBody: { fontSize: 12, fontFamily: "Inter_400Regular" },
  notifTime: { fontSize: 11, fontFamily: "Inter_400Regular" },
});
