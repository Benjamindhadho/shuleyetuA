import { ErrorState } from "@/common/comps/ErrorState";
import { LoadingState } from "@/common/comps/LoadingState";
import { COLORS, FONT, RADIUS, SPACING } from "@/constants/constants";
import { Tabs } from "@/parent/comps/Tabs";
import { ResultsList } from "@/result/comps/ResultsList";
import { useTeacherDashboard } from "@/teacher/hooks/useTeacherDashboard";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

export default function TeacherDashboard() {
  const { tab, changeTab, teacher, teacherLoading, groupedAssignments, error } =
    useTeacherDashboard();

  // ── Global Loading ────────────────────────────
  if (teacherLoading) {
    return <LoadingState variant="fullscreen" text="Loading dashboard..." />;
  }

  // ── Error ─────────────────────────────────────
  if (error || !teacher) {
    return (
      <ErrorState
        variant="fullscreen"
        severity="error"
        message={error?.message ?? "Failed to load teacher dashboard"}
      />
    );
  }

  return (
    <View style={styles.root}>
      {/* ── Hero header ── */}
      <View style={styles.hero}>
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />

        <View style={styles.heroContent}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>Teacher</Text>
              <Text style={styles.heroTitle}>Dashboard</Text>
            </View>
            <View style={styles.heroBadge}>
              <MaterialCommunityIcons
                name="account-tie-outline"
                size={20}
                color={COLORS.primaryLight}
              />
            </View>
          </View>

          {/* Teacher info inline in hero */}
          <View style={styles.heroTeacherInfo}>
            <Text style={styles.heroTeacherName}>{teacher.name}</Text>
            <Text style={styles.heroTeacherMeta}>TSC: {teacher.tscNumber}</Text>
          </View>
        </View>
      </View>

      {/* ── Scrollable body ── */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Tabs */}
        <Tabs
          activeTab={tab}
          onChange={changeTab}
          tabs={[
            {
              key: "results",
              label: "Results",
              icon: "clipboard-text-outline",
              showAdd: false,
            },
          ]}
        />

        {/* Tab content */}
        {tab === "results" && (
          <ResultsList groupedAssignments={groupedAssignments} />
        )}
      </ScrollView>
    </View>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
  },

  // Hero
  hero: {
    backgroundColor: COLORS.primary,
    paddingTop: 52,
    paddingBottom: 28,
    paddingHorizontal: SPACING.pageGutter,
    overflow: "hidden",
    position: "relative",
  },
  heroCircle1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.1,
    top: -60,
    right: -50,
  },
  heroCircle2: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primaryLighter,
    opacity: 0.08,
    bottom: -30,
    left: -30,
  },
  heroContent: {
    zIndex: 2,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroLabel: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.primarySoft,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: FONT["2xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    letterSpacing: FONT.tighter,
  },
  heroBadge: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },

  // Teacher info in hero
  heroTeacherInfo: {
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.15)",
  },
  heroTeacherName: {
    fontSize: FONT.lg,
    fontWeight: FONT.bold,
    color: COLORS.white,
  },
  heroTeacherMeta: {
    fontSize: FONT.sm,
    color: COLORS.primarySoft,
    marginTop: 2,
  },

  // Body
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING["10"],
  },
});
