import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Platform, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth, FacultyUser } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

const TODAY_CLASSES = [
  { time: "8:00 - 9:00", subject: "Data Structures", section: "CSE-A", room: "CSE-301", students: 62, attendanceDone: true },
  { time: "9:00 - 10:00", subject: "Computer Networks", section: "CSE-B", room: "CSE-302", students: 58, attendanceDone: false, isCurrent: true },
  { time: "11:15 - 12:15", subject: "Data Structures", section: "CSE-C", room: "CSE-401", students: 60, attendanceDone: false },
  { time: "2:30 - 3:30", subject: "DBMS", section: "CSE-B", room: "CSE-302", students: 58, attendanceDone: false },
];

const PENDING_ATTENDANCE = TODAY_CLASSES.filter((c) => !c.attendanceDone && !c.isCurrent);

export default function FacultyDashboard() {
  const { user } = useAuth();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  const faculty = user as FacultyUser;
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const dateStr = now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" });
  const currentClass = TODAY_CLASSES.find((c) => c.isCurrent);

  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 800); };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.navy }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.name}>{faculty?.name ?? "Faculty"}</Text>
            <Text style={styles.meta}>{faculty?.designation} · {faculty?.department?.split(" ")[0]}</Text>
          </View>
          <View style={styles.timeBox}>
            <Text style={styles.timeText}>{timeStr}</Text>
            <Text style={styles.dateText}>{dateStr.split(",")[0]}</Text>
          </View>
        </View>
        <View style={styles.statusRow}>
          <View style={[styles.statusChip, { backgroundColor: colors.success + "30" }]}>
            <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
            <Text style={[styles.statusText, { color: colors.success }]}>In Campus</Text>
          </View>
          <View style={[styles.statusChip, { backgroundColor: "#FFFFFF22" }]}>
            <Feather name="book" size={12} color="#93C5FD" />
            <Text style={[styles.statusText, { color: "#93C5FD" }]}>{TODAY_CLASSES.length} classes today</Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        {/* Current class card */}
        {currentClass && (
          <View style={[styles.currentCard, { backgroundColor: colors.primary }]}>
            <View style={styles.currentHeader}>
              <View style={[styles.liveBadge, { backgroundColor: "#FFFFFF30" }]}>
                <View style={[styles.liveDot, { backgroundColor: "#6EE7B7" }]} />
                <Text style={styles.liveText}>LIVE NOW</Text>
              </View>
              <Text style={styles.currentTime}>{currentClass.time}</Text>
            </View>
            <Text style={styles.currentSubject}>{currentClass.subject}</Text>
            <Text style={styles.currentMeta}>{currentClass.section} · {currentClass.room} · {currentClass.students} students</Text>
            <Pressable style={[styles.markBtn, { backgroundColor: "#FFFFFF20", borderColor: "#FFFFFF40" }]}>
              <Feather name="check-square" size={16} color="#FFF" />
              <Text style={styles.markBtnText}>Mark Attendance</Text>
            </Pressable>
          </View>
        )}

        {/* Pending attendance alert */}
        {PENDING_ATTENDANCE.length > 0 && (
          <View style={[styles.alertCard, { backgroundColor: colors.warning + "15", borderColor: colors.warning + "40" }]}>
            <Feather name="clock" size={18} color={colors.warning} />
            <Text style={[styles.alertText, { color: colors.warning }]}>
              {PENDING_ATTENDANCE.length} class{PENDING_ATTENDANCE.length > 1 ? "es" : ""} pending attendance
            </Text>
          </View>
        )}

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          {[
            { label: "Students", value: "238", icon: "users", color: colors.primary },
            { label: "Subjects", value: `${faculty?.subjects?.length ?? 3}`, icon: "book", color: colors.accent },
            { label: "Sections", value: "3", icon: "layers", color: colors.success },
            { label: "Attendance", value: "87%", icon: "trending-up", color: colors.warning },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, { backgroundColor: colors.card }]}>
              <View style={[styles.statIcon, { backgroundColor: s.color + "20" }]}>
                <Feather name={s.icon as any} size={16} color={s.color} />
              </View>
              <Text style={[styles.statVal, { color: colors.foreground }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Today's schedule */}
        <View style={{ paddingHorizontal: 16, marginTop: 4 }}>
          <Text style={[styles.sectionHeader, { color: colors.foreground }]}>Today's Classes</Text>
          {TODAY_CLASSES.map((cls, i) => (
            <View
              key={i}
              style={[
                styles.classCard,
                {
                  backgroundColor: cls.isCurrent ? colors.primary + "10" : colors.card,
                  borderColor: cls.isCurrent ? colors.primary + "50" : colors.border,
                  opacity: cls.attendanceDone ? 0.65 : 1,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.classSubject, { color: colors.foreground }]}>{cls.subject}</Text>
                <Text style={[styles.classMeta, { color: colors.mutedForeground }]}>{cls.section} · {cls.room} · {cls.students} students</Text>
              </View>
              <View style={{ alignItems: "flex-end", gap: 4 }}>
                <Text style={[styles.classTime, { color: cls.isCurrent ? colors.primary : colors.mutedForeground }]}>{cls.time}</Text>
                {cls.attendanceDone ? (
                  <View style={[styles.doneBadge, { backgroundColor: colors.success + "20" }]}>
                    <Feather name="check" size={11} color={colors.success} />
                    <Text style={[styles.doneText, { color: colors.success }]}>Done</Text>
                  </View>
                ) : cls.isCurrent ? (
                  <View style={[styles.doneBadge, { backgroundColor: colors.primary + "20" }]}>
                    <Text style={[styles.doneText, { color: colors.primary }]}>In Progress</Text>
                  </View>
                ) : (
                  <View style={[styles.doneBadge, { backgroundColor: colors.warning + "20" }]}>
                    <Text style={[styles.doneText, { color: colors.warning }]}>Pending</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  greeting: { fontSize: 13, color: "#93C5FD", fontFamily: "Inter_400Regular" },
  name: { fontSize: 22, color: "#FFF", fontFamily: "Inter_700Bold", marginTop: 2 },
  meta: { fontSize: 12, color: "#93C5FD", fontFamily: "Inter_400Regular", marginTop: 2 },
  timeBox: { alignItems: "flex-end" },
  timeText: { fontSize: 22, color: "#FFF", fontFamily: "Inter_700Bold" },
  dateText: { fontSize: 12, color: "#93C5FD", fontFamily: "Inter_400Regular" },
  statusRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  statusChip: { flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  currentCard: { margin: 16, borderRadius: 16, padding: 18 },
  currentHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  liveBadge: { flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  liveDot: { width: 6, height: 6, borderRadius: 3 },
  liveText: { color: "#FFF", fontSize: 11, fontFamily: "Inter_700Bold", letterSpacing: 0.5 },
  currentTime: { color: "#FFFFFF99", fontSize: 13, fontFamily: "Inter_500Medium" },
  currentSubject: { color: "#FFF", fontSize: 22, fontFamily: "Inter_700Bold", marginBottom: 4 },
  currentMeta: { color: "#FFFFFF99", fontSize: 13, fontFamily: "Inter_400Regular", marginBottom: 14 },
  markBtn: { flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 10, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 10, alignSelf: "flex-start" },
  markBtnText: { color: "#FFF", fontSize: 14, fontFamily: "Inter_600SemiBold" },
  alertCard: { marginHorizontal: 16, borderRadius: 12, borderWidth: 1, padding: 12, flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 4 },
  alertText: { fontSize: 13, fontFamily: "Inter_600SemiBold", flex: 1 },
  statsRow: { flexDirection: "row", gap: 10, marginHorizontal: 16, marginTop: 12, marginBottom: 4 },
  statCard: { flex: 1, borderRadius: 12, padding: 12, alignItems: "center", gap: 4, shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  statIcon: { width: 32, height: 32, borderRadius: 10, alignItems: "center", justifyContent: "center", marginBottom: 2 },
  statVal: { fontSize: 16, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 10, fontFamily: "Inter_500Medium", textAlign: "center" },
  sectionHeader: { fontSize: 16, fontFamily: "Inter_700Bold", marginBottom: 10 },
  classCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8, flexDirection: "row", alignItems: "center" },
  classSubject: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 2 },
  classMeta: { fontSize: 12, fontFamily: "Inter_400Regular" },
  classTime: { fontSize: 12, fontFamily: "Inter_600SemiBold", marginBottom: 4 },
  doneBadge: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  doneText: { fontSize: 10, fontFamily: "Inter_600SemiBold" },
});
