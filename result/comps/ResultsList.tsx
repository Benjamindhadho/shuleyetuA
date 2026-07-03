import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

type Assignment = {
  id: number;
  subject: { id: number; name: string };
  grade: { id: number; name: string };
};

type Props = {
  groupedAssignments: Record<string, Assignment[]> | undefined;
};

export function ResultsList({ groupedAssignments }: Props) {
  const router = useRouter();

  if (!groupedAssignments || Object.keys(groupedAssignments).length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialCommunityIcons
          name="clipboard-text-off-outline"
          size={48}
          color={COLORS.textMuted}
        />
        <Text style={styles.emptyText}>No assignments found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {Object.entries(groupedAssignments).map(([gradeName, assignments]) => (
        <View key={gradeName} style={styles.gradeSection}>
          {/* Grade header */}
          <View style={styles.gradeHeader}>
            <View style={styles.gradeIconWrap}>
              <MaterialCommunityIcons
                name="google-classroom"
                size={16}
                color={COLORS.primary}
              />
            </View>
            <Text style={styles.gradeName}>{gradeName}</Text>
            <Text style={styles.gradeCount}>
              {assignments.length} subject{assignments.length !== 1 ? "s" : ""}
            </Text>
          </View>

          {/* Subject cards */}
          <View style={styles.subjectList}>
            {assignments.map((assignment) => (
              <TouchableOpacity
                key={assignment.id}
                style={styles.subjectCard}
                activeOpacity={0.7}
                onPress={() =>
                  router.push({
                    pathname: "/result/add-result/result-entry",
                    params: {
                      assignmentId: assignment.id,
                      gradeId: assignment.grade.id,
                      subjectName: assignment.subject.name,
                    },
                  })
                }
              >
                <View style={styles.subjectLeft}>
                  <View style={styles.subjectIconWrap}>
                    <MaterialCommunityIcons
                      name="book-open-outline"
                      size={18}
                      color={COLORS.primary}
                    />
                  </View>
                  <Text style={styles.subjectName}>
                    {assignment.subject.name}
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={20}
                  color={COLORS.textMuted}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    gap: SPACING.md,
  },

  // Empty
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING["10"],
    gap: SPACING.sm,
  },
  emptyText: {
    fontSize: FONT.sm,
    color: COLORS.textMuted,
  },

  // Grade section
  gradeSection: {
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  gradeHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.primaryUltraLight ?? `${COLORS.primary}0D`,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: SPACING.xs,
  },
  gradeIconWrap: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primarySoft ?? `${COLORS.primary}1A`,
    alignItems: "center",
    justifyContent: "center",
  },
  gradeName: {
    flex: 1,
    fontSize: FONT.md,
    fontWeight: FONT.semibold,
    color: COLORS.textPrimary,
  },
  gradeCount: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
  },

  // Subject cards
  subjectList: {
    paddingVertical: SPACING.xs,
  },
  subjectCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  subjectLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  subjectIconWrap: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.bgScreen,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  subjectName: {
    fontSize: FONT.md,
    color: COLORS.textPrimary,
    fontWeight: FONT.medium,
  },
});
