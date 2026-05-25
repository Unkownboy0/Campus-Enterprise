import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

const SEMESTERS = [
  { sem: 1, sgpa: "8.2", subjects: [{ name: "Engineering Maths I", max: 100, scored: 82, grade: "B+" }, { name: "Engineering Physics", max: 100, scored: 76, grade: "B" }, { name: "Programming in C", max: 100, scored: 91, grade: "A+" }] },
  { sem: 2, sgpa: "8.5", subjects: [{ name: "Engineering Maths II", max: 100, scored: 85, grade: "A" }, { name: "Data Structures", max: 100, scored: 88, grade: "A" }, { name: "Digital Electronics", max: 100, scored: 82, grade: "B+" }] },
  { sem: 3, sgpa: "7.9", subjects: [{ name: "Discrete Maths", max: 100, scored: 78, grade: "B" }, { name: "OOP with Java", max: 100, scored: 80, grade: "B+" }, { name: "Computer Architecture", max: 100, scored: 75, grade: "B" }] },
  { sem: 4, sgpa: "8.8", subjects: [{ name: "Algorithms", max: 100, scored: 90, grade: "A+" }, { name: "Database Systems", max: 100, scored: 88, grade: "A" }, { name: "Software Engineering", max: 100, scored: 86, grade: "A" }] },
];

const INTERNAL_MARKS = [
  { subject: "Data Structures", ca1: 24, ca2: 22, ca3: 23, max: 25, total: 42, maxTotal: 50 },
  { subject: "Computer Networks", ca1: 21, ca2: 19, ca3: 22, max: 25, total: 38, maxTotal: 50 },
  { subject: "Database Management", ca1: 24, ca2: 23, ca3: 24, max: 25, total: 45, maxTotal: 50 },
  { subject: "Web Technologies", ca1: 22, ca2: 21, ca3: 23, max: 25, total: 40, maxTotal: 50 },
  { subject: "Operating Systems", ca1: 19, ca2: 18, ca3: 20, max: 25, total: 35, maxTotal: 50 },
];

export default function StudentAcademic() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<"marks" | "internal">("marks");
  const [expandedSem, setExpandedSem] = useState<number | null>(4);
  const cgpa = "8.4";
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.navy }]}>
        <Text style={styles.title}>Academic Records</Text>
        <View style={styles.cgpaRow}>
          <View style={[styles.cgpaBadge, { backgroundColor: "#FFFFFF22" }]}>
            <Text style={styles.cgpaLabel}>CGPA</Text>
            <Text style={styles.cgpaVal}>{cgpa}</Text>
          </View>
          <View style={[styles.cgpaBadge, { backgroundColor: "#FFFFFF22" }]}>
            <Text style={styles.cgpaLabel}>Arrears</Text>
            <Text style={styles.cgpaVal}>0</Text>
          </View>
          <View style={[styles.cgpaBadge, { backgroundColor: "#FFFFFF22" }]}>
            <Text style={styles.cgpaLabel}>Sem</Text>
            <Text style={styles.cgpaVal}>5</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={[styles.tabRow, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        {(["marks", "internal"] as const).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[styles.tabBtn, tab === t && [styles.tabActive, { borderBottomColor: colors.primary }]]}>
            <Text style={[styles.tabLabel, { color: tab === t ? colors.primary : colors.mutedForeground }]}>
              {t === "marks" ? "Semester Marks" : "Internal Marks"}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 90 }} showsVerticalScrollIndicator={false}>
        {tab === "marks" ? (
          SEMESTERS.map((s) => (
            <Pressable
              key={s.sem}
              onPress={() => setExpandedSem(expandedSem === s.sem ? null : s.sem)}
              style={[styles.semCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={styles.semHeader}>
                <View style={[styles.semBadge, { backgroundColor: colors.primary + "20" }]}>
                  <Text style={[styles.semBadgeText, { color: colors.primary }]}>Sem {s.sem}</Text>
                </View>
                <View style={{ flex: 1, paddingLeft: 12 }}>
                  <Text style={[styles.sgpaText, { color: colors.foreground }]}>SGPA: <Text style={{ color: colors.primary }}>{s.sgpa}</Text></Text>
                </View>
                <Feather name={expandedSem === s.sem ? "chevron-up" : "chevron-down"} size={18} color={colors.mutedForeground} />
              </View>
              {expandedSem === s.sem && (
                <View style={[styles.subjectTable, { borderTopColor: colors.border }]}>
                  <View style={[styles.tableRow, { backgroundColor: colors.muted }]}>
                    <Text style={[styles.tableHead, { color: colors.mutedForeground, flex: 2 }]}>Subject</Text>
                    <Text style={[styles.tableHead, { color: colors.mutedForeground }]}>Score</Text>
                    <Text style={[styles.tableHead, { color: colors.mutedForeground }]}>Grade</Text>
                  </View>
                  {s.subjects.map((sub, i) => (
                    <View key={i} style={[styles.tableRow, { borderTopColor: colors.border, borderTopWidth: i === 0 ? 0 : 1 }]}>
                      <Text style={[styles.tableCell, { color: colors.foreground, flex: 2 }]}>{sub.name}</Text>
                      <Text style={[styles.tableCell, { color: colors.foreground }]}>{sub.scored}/{sub.max}</Text>
                      <View style={[styles.gradeBadge, { backgroundColor: sub.scored >= 85 ? colors.success + "20" : sub.scored >= 70 ? colors.primary + "20" : colors.warning + "20" }]}>
                        <Text style={[styles.gradeText, { color: sub.scored >= 85 ? colors.success : sub.scored >= 70 ? colors.primary : colors.warning }]}>{sub.grade}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </Pressable>
          ))
        ) : (
          <View>
            <View style={[styles.internalHeader, { backgroundColor: colors.muted, borderRadius: 10 }]}>
              <Text style={[styles.internalHead, { color: colors.mutedForeground, flex: 2 }]}>Subject</Text>
              <Text style={[styles.internalHead, { color: colors.mutedForeground }]}>CA1</Text>
              <Text style={[styles.internalHead, { color: colors.mutedForeground }]}>CA2</Text>
              <Text style={[styles.internalHead, { color: colors.mutedForeground }]}>CA3</Text>
              <Text style={[styles.internalHead, { color: colors.mutedForeground }]}>Total</Text>
            </View>
            {INTERNAL_MARKS.map((m, i) => {
              const pct = (m.total / m.maxTotal) * 100;
              const color = pct >= 70 ? colors.success : pct >= 50 ? colors.warning : colors.destructive;
              return (
                <View key={i} style={[styles.internalRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <Text style={[styles.internalCell, { color: colors.foreground, flex: 2, fontFamily: "Inter_600SemiBold" }]} numberOfLines={1}>{m.subject}</Text>
                  <Text style={[styles.internalCell, { color: colors.mutedForeground }]}>{m.ca1}</Text>
                  <Text style={[styles.internalCell, { color: colors.mutedForeground }]}>{m.ca2}</Text>
                  <Text style={[styles.internalCell, { color: colors.mutedForeground }]}>{m.ca3}</Text>
                  <Text style={[styles.internalCell, { color, fontFamily: "Inter_700Bold" }]}>{m.total}/{m.maxTotal}</Text>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  title: { fontSize: 22, color: "#FFF", fontFamily: "Inter_700Bold", marginBottom: 12 },
  cgpaRow: { flexDirection: "row", gap: 10 },
  cgpaBadge: { borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, alignItems: "center" },
  cgpaLabel: { color: "#93C5FD", fontSize: 11, fontFamily: "Inter_500Medium" },
  cgpaVal: { color: "#FFF", fontSize: 18, fontFamily: "Inter_700Bold", marginTop: 2 },
  tabRow: { flexDirection: "row", borderBottomWidth: 1 },
  tabBtn: { flex: 1, paddingVertical: 14, alignItems: "center", borderBottomWidth: 2, borderBottomColor: "transparent" },
  tabActive: {},
  tabLabel: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  semCard: { borderRadius: 14, borderWidth: 1, marginBottom: 10, overflow: "hidden" },
  semHeader: { flexDirection: "row", alignItems: "center", padding: 14 },
  semBadge: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  semBadgeText: { fontSize: 13, fontFamily: "Inter_700Bold" },
  sgpaText: { fontSize: 14, fontFamily: "Inter_500Medium" },
  subjectTable: { borderTopWidth: 1 },
  tableRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 10 },
  tableHead: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 0.5, textTransform: "uppercase" },
  tableCell: { fontSize: 13, fontFamily: "Inter_400Regular" },
  gradeBadge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  gradeText: { fontSize: 12, fontFamily: "Inter_700Bold" },
  internalHeader: { flexDirection: "row", alignItems: "center", padding: 12, marginBottom: 6 },
  internalHead: { fontSize: 11, fontFamily: "Inter_600SemiBold", textAlign: "center" },
  internalRow: { flexDirection: "row", alignItems: "center", borderRadius: 10, borderWidth: 1, padding: 12, marginBottom: 6 },
  internalCell: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
});
