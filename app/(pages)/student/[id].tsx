import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useStudentDetails } from "@/student/hooks/useStudentDetails";
import { StudentHeader } from "@/student/comps/StudentAvatarHeader";
import { StudentInfoCard } from "@/student/comps/StudentInfoCard";
import { StudentActions } from "@/student/comps/StudentActions";
import { LoadingState } from "@/common/comps/LoadingState";
import { ErrorState } from "@/common/comps/ErrorState";
import { COLORS, SPACING } from "@/constants/constants";

export default function StudentDetails() {
  const { student, loading, error, deleting, handleEdit, handleDelete } =
    useStudentDetails();

  // ── Loading ──
  if (loading) {
    return <LoadingState variant="fullscreen" text="Loading student details..." />;
  }

  // ── Error ──
  if (error) {
    return (
      <ErrorState
        variant="fullscreen"
        severity="error"
        message={error.message}
      />
    );
  }

  // ── Empty ──
  if (!student) {
    return (
      <ErrorState
        variant="fullscreen"
        severity="empty"
        message="This student record could not be found."
      />
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Avatar + name ── */}
        <StudentHeader
          firstName={student.firstName}
          lastName={student.lastName}
          surname={student.surname}
          subtitle={student.grade?.name ? `Grade ${student.grade.name}` : "Student"}
          size="lg"
        />

        {/* ── Info card ── */}
        <StudentInfoCard
          admissionNumber={student.admissionNumber}
          gradeName={student.grade?.name}
          schoolName={student.school?.name}
          schoolPhone={student.school?.phone}
        />
      </ScrollView>

      {/* ── Actions pinned to bottom ── */}
      <View style={styles.actionsBar}>
        <StudentActions
          onEdit={handleEdit}
          onDelete={handleDelete}
          deleting={deleting}
          studentName={`${student.firstName} ${student.lastName}`}
        />
      </View>
    </View>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: SPACING["10"],
  },
  actionsBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.lg,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 8,
  },
});
