import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

const SUBJECTS = [
  { code: "CS5001", name: "Data Structures", conducted: 45, attended: 36, faculty: "Dr. Priya Sharma" },
  { code: "CS5002", name: "Computer Networks", conducted: 42, attended: 30, faculty: "Dr. A. Kumar" },
  { code: "CS5003", name: "Database Management", conducted: 40, attended: 35, faculty: "Mr. S. Rajan" },
  { code: "CS5004", name: "Web Technologies", conducted: 36, attended: 27, faculty: "Dr. Priya Sharma" },
  { code: "CS5005", name: "Operating Systems", conducted: 44, attended: 28, faculty: "Dr. M. Venkat" },
  { code: "HS5001", name: "Soft Skills", conducted: 24, attended: 22, faculty: "Ms. T. Lakshmi" },
];

const CALENDAR_DATA: Record<string, "P" | "A" | "L"> = {
  "2025-12-01": "P", "2025-12-02": "P", "2025-12-03": "A", "2025-12-04": "P",
  "2025-12-08": "P", "2025-12-09": "L", "2025-12-10": "P", "2025-12-11": "P",
  "2025-12-15": "P", "2025-12-16": "P", "2025-12-17": "A", "2025-12-18": "P",
};

function AttendanceBar({ pct, colors }: { pct: number; colors: ReturnType<typeof import("@/hooks/useColors").useColors> }) {
  const color = pct >= 75 ? colors.success : pct >= 65 ? colors.warning : colors.destructive;
  return (
    <View style={{ marginTop: 6 }}>
      <View style={[ab.track, { backgroundColor: colors.muted }]}>
        <View style={[ab.fill, { width: `${pct}%` as any, backgroundColor: color }]} />
      </View>
    </View>
  );
}
const ab = StyleSheet.create({
  track: { height: 6, borderRadius: 3, overflow: "hidden" },
  fill: { height: 6, borderRadius: 3 },
});

export default function StudentAttendance() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<string | null>(null);
  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const overall = Math.round(SUBJECTS.reduce((s, x) => s + (x.attended / x.conducted) * 100, 0) / SUBJECTS.length);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.navy }]}>
        <Text style={styles.title}>Attendance</Text>
        <Text style={styles.subtitle}>Semester 5 · Section A</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 90 }} showsVerticalScrollIndicator={false}>
        {/* Overall card */}
        <View style={[styles.overallCard, { backgroundColor: colors.primary }]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.overallLabel}>Overall Attendance</Text>
            <Text style={styles.overallPct}>{overall}%</Text>
            <Text style={styles.overallSub}>{overall >= 75 ? "You are eligible for exams" : "Below minimum — attend more classes"}</Text>
          </View>
          <View style={[styles.overallCircle, { borderColor: "#FFFFFF40" }]}>
            <Feather name={overall >= 75 ? "check-circle" : "alert-circle"} size={36} color="#FFF" />
          </View>
        </View>

        {/* Subject list */}
        <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
          <Text style={[styles.sectionHeader, { color: colors.foreground }]}>Subject-wise</Text>
          {SUBJECTS.map((s) => {
            const pct = Math.round((s.attended / s.conducted) * 100);
            const color = pct >= 75 ? colors.success : pct >= 65 ? colors.warning : colors.destructive;
            const needed = pct < 75 ? Math.ceil((0.75 * s.conducted - s.attended) / 0.25) : 0;
            const isOpen = selected === s.code;
            return (
              <Pressable
                key={s.code}
                onPress={() => setSelected(isOpen ? null : s.code)}
                style={[styles.subjectCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              >
                <View style={styles.subjectRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.subjectName, { color: colors.foreground }]}>{s.name}</Text>
                    <Text style={[styles.subjectCode, { color: colors.mutedForeground }]}>{s.code} · {s.faculty}</Text>
                    <AttendanceBar pct={pct} colors={colors} />
                  </View>
                  <View style={{ alignItems: "flex-end", paddingLeft: 12 }}>
                    <Text style={[styles.pctBig, { color }]}>{pct}%</Text>
                    <Text style={[styles.pctSub, { color: colors.mutedForeground }]}>{s.attended}/{s.conducted}</Text>
                  </View>
                </View>
                {isOpen && (
                  <View style={[styles.expanded, { borderTopColor: colors.border }]}>
                    <Text style={[styles.expandedText, { color: colors.mutedForeground }]}>Faculty: {s.faculty}</Text>
                    <Text style={[styles.expandedText, { color: colors.mutedForeground }]}>Classes conducted: {s.conducted}</Text>
                    <Text style={[styles.expandedText, { color: colors.mutedForeground }]}>Classes attended: {s.attended}</Text>
                    {needed > 0 ? (
                      <Text style={[styles.expandedAlert, { color: colors.destructive }]}>
                        Need to attend {needed} more consecutive classes to reach 75%
                      </Text>
                    ) : (
                      <Text style={[styles.expandedGood, { color: colors.success }]}>
                        Eligible for exams
                      </Text>
                    )}
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Mini calendar */}
        <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
          <Text style={[styles.sectionHeader, { color: colors.foreground }]}>December 2025</Text>
          <View style={[styles.calendarCard, { backgroundColor: colors.card }]}>
            <View style={styles.calDaysRow}>
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                <Text key={i} style={[styles.calDay, { color: colors.mutedForeground }]}>{d}</Text>
              ))}
            </View>
            <View style={styles.calGrid}>
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1;
                const key = `2025-12-${String(day).padStart(2, "0")}`;
                const status = CALENDAR_DATA[key];
                return (
                  <View
                    key={i}
                    style={[
                      styles.calCell,
                      status === "P" ? { backgroundColor: colors.success + "20" } :
                      status === "A" ? { backgroundColor: colors.destructive + "20" } :
                      status === "L" ? { backgroundColor: colors.warning + "20" } : {},
                    ]}
                  >
                    <Text style={[styles.calNum, { color: status ? (status === "P" ? colors.success : status === "A" ? colors.destructive : colors.warning) : colors.mutedForeground }]}>
                      {day <= 31 ? day : ""}
                    </Text>
                  </View>
                );
              })}
            </View>
            <View style={styles.calLegend}>
              {[["P", colors.success, "Present"], ["A", colors.destructive, "Absent"], ["L", colors.warning, "Late"]].map(([k, c, l]) => (
                <View key={k as string} style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: c as string }]} />
                  <Text style={[styles.legendLabel, { color: colors.mutedForeground }]}>{l as string}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  title: { fontSize: 22, color: "#FFF", fontFamily: "Inter_700Bold" },
  subtitle: { fontSize: 13, color: "#93C5FD", fontFamily: "Inter_400Regular", marginTop: 2 },
  overallCard: { margin: 16, borderRadius: 16, padding: 20, flexDirection: "row", alignItems: "center" },
  overallLabel: { color: "#FFFFFF99", fontSize: 13, fontFamily: "Inter_500Medium" },
  overallPct: { color: "#FFF", fontSize: 40, fontFamily: "Inter_700Bold", marginVertical: 4 },
  overallSub: { color: "#FFFFFF99", fontSize: 12, fontFamily: "Inter_400Regular" },
  overallCircle: { width: 64, height: 64, borderRadius: 32, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  sectionHeader: { fontSize: 16, fontFamily: "Inter_700Bold", marginBottom: 10 },
  subjectCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 8 },
  subjectRow: { flexDirection: "row", alignItems: "center" },
  subjectName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  subjectCode: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  pctBig: { fontSize: 20, fontFamily: "Inter_700Bold" },
  pctSub: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  expanded: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, gap: 4 },
  expandedText: { fontSize: 13, fontFamily: "Inter_400Regular" },
  expandedAlert: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginTop: 4 },
  expandedGood: { fontSize: 13, fontFamily: "Inter_600SemiBold", marginTop: 4 },
  calendarCard: { borderRadius: 14, padding: 14 },
  calDaysRow: { flexDirection: "row", marginBottom: 6 },
  calDay: { flex: 1, textAlign: "center", fontSize: 11, fontFamily: "Inter_600SemiBold" },
  calGrid: { flexDirection: "row", flexWrap: "wrap" },
  calCell: { width: "14.28%" as any, aspectRatio: 1, alignItems: "center", justifyContent: "center", borderRadius: 6, marginVertical: 1 },
  calNum: { fontSize: 12, fontFamily: "Inter_500Medium" },
  calLegend: { flexDirection: "row", gap: 16, marginTop: 10, justifyContent: "center" },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendLabel: { fontSize: 12, fontFamily: "Inter_400Regular" },
});
