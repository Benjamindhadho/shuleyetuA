// app/school-admin/school-admin.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

import { ErrorState } from "@/common/comps/ErrorState";
import { LoadingState } from "@/common/comps/LoadingState";
import { SearchBar } from "@/common/comps/SearchBar";
import { useSearch } from "@/common/hooks/useSearch";
import { COLORS, FONT, RADIUS, SPACING } from "@/constants/constants";
import { GradesList } from "@/grades/comps/GradesList";
import { EventsTab } from "@/parent/comps/EventsTab";
import { Tabs } from "@/parent/comps/Tabs";
import { useSchoolAdmin } from "@/schoolAdmin/hooks/useSchoolAdmin";
import { SchoolHeader } from "@/schoolAdmin/students/SchoolHeader";
import { StudentsList } from "@/schoolAdmin/students/StudentsList";
import { TeachersList } from "@/schoolAdmin/teachers/TeachersList";

export default function SchoolAdminScreen() {
  const {
    tab,
    changeTab,
    adminData,
    adminLoading,
    teacherData,
    teacherLoading,
    studentData,
    studentLoading,
    gradeData,
    gradeLoading,
    events,
    eventLoading,
    eventError,
    error,
  } = useSchoolAdmin();

  const { searchQuery, setSearchQuery, searchData, searchLoading } =
    useSearch();

  // ── Global loading ────────────────────────────
  if (adminLoading) {
    return <LoadingState variant="fullscreen" text="Loading dashboard..." />;
  }

  // ── Error ─────────────────────────────────────
  if (error) {
    return (
      <ErrorState
        variant="fullscreen"
        severity="error"
        message={error.message}
      />
    );
  }

  const school = adminData?.mySchoolAdmin?.[0];

  // ── Resolve students (search vs default) ──────
  const studentsToDisplay = searchQuery.trim()
    ? searchData?.searchStudents || []
    : studentData?.allStudents || [];

  // ── Tab content loading ───────────────────────
  const tabLoading = teacherLoading || studentLoading || gradeLoading;

  return (
    <View style={styles.root}>
      {/* ── Hero header ── */}
      <View style={styles.hero}>
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />

        <View style={styles.heroContent}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>School Admin</Text>
              <Text style={styles.heroTitle}>Dashboard</Text>
            </View>
            <View style={styles.heroBadge}>
              <MaterialCommunityIcons
                name="shield-check-outline"
                size={20}
                color={COLORS.primaryLight}
              />
            </View>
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
        {/* School info card */}
        <SchoolHeader school={school} />

        {/* Tabs */}
        <Tabs
          activeTab={tab}
          onChange={changeTab}
          tabs={[
            {
              key: "students",
              label: "Students",
              icon: "account-group-outline",
              showAdd: true,
              addRoute: "/student/add-student",
            },
            {
              key: "teachers",
              label: "Teachers",
              icon: "account-tie-outline",
              showAdd: true,
              addRoute: "/teacher/add-teacher",
            },
            {
              key: "grades",
              label: "Grades",
              icon: "google-classroom",
              showAdd: true,
              addRoute: "/schoolAdmin/add-grade",
            },
            {
              key: "events",
              label: "Events",
              icon: "calendar-month-outline",
              showAdd: true,
              addRoute: "/event/add-event",
            },
          ]}
        />

        {/* Search bar — students only */}
        {tab === "students" && (
          <SearchBar
            placeholder="Search students..."
            onSearch={setSearchQuery}
            loading={searchLoading}
            style={styles.searchBar}
          />
        )}

        {/* Tab content */}
        {tab === "events" ? (
          <View style={styles.tabContent}>
            <EventsTab
              events={events}
              loading={eventLoading}
              error={eventError}
            />
          </View>
        ) : tabLoading ? (
          <LoadingState variant="inline" text="Loading data..." />
        ) : (
          <>
            {tab === "teachers" && (
              <TeachersList teachers={teacherData?.listTeachers || []} />
            )}

            {tab === "students" && (
              <StudentsList
                students={studentsToDisplay}
                emptyText={
                  searchQuery
                    ? "No students match your search"
                    : "No students added yet"
                }
              />
            )}

            {tab === "grades" && <GradesList grades={gradeData || []} />}
          </>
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

  // Body
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING["10"],
  },

  // Search
  searchBar: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },

  // Tab content wrapper (events only, for consistent padding)
  tabContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
  },
});
