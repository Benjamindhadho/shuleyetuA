// app/class-teacher/create.tsx
import { View, StyleSheet, ScrollView, SafeAreaView } from "react-native";
import { Text, Button } from "react-native-paper";
import { Picker } from "@react-native-picker/picker";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { LoadingState } from "@/common/comps/LoadingState";
import { ErrorState } from "@/common/comps/ErrorState";
import { useClassTeacherForm } from "@/classTeacher/hooks/useClassTeacherForm";
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

export default function CreateClassTeacher() {
  const {
    teacherId,
    gradeId,
    setTeacherId,
    setGradeId,
    teachers,
    grades,
    selectedTeacher,
    selectedGrade,
    isLoading,
    isFormValid,
    submitting,
    handleSubmit,
  } = useClassTeacherForm();

  if (isLoading) {
    return <LoadingState variant="fullscreen" text="Loading teachers and grades..." />;
  }

  return (
    <SafeAreaView style={styles.root}>
      {/* ── Hero header (matches SchoolAdmin pattern) ── */}
      <View style={styles.hero}>
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />

        <View style={styles.heroContent}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>Class Management</Text>
              <Text style={styles.heroTitle}>Assign Teacher</Text>
            </View>
            <View style={styles.heroBadge}>
              <MaterialCommunityIcons
                name="clipboard-account-outline"
                size={20}
                color={COLORS.portal.classTeacher.accent}
              />
            </View>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Teacher picker card ── */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="account-tie-outline"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.sectionTitle}>Teacher</Text>
            <View style={styles.requiredBadge}>
              <Text style={styles.requiredText}>Required</Text>
            </View>
          </View>

          <View style={styles.pickerWrap}>
            <Picker
              selectedValue={teacherId}
              onValueChange={setTeacherId}
              style={styles.picker}
              dropdownIconColor={COLORS.portal.classTeacher.accent}
            >
              <Picker.Item
                label="Select a teacher..."
                value=""
                color={COLORS.textMuted}
              />
              {teachers.map((t: any) => (
                <Picker.Item
                  key={t.id}
                  label={t.name}
                  value={t.id}
                  color={COLORS.textPrimary}
                />
              ))}
            </Picker>
          </View>

          {selectedTeacher && (
            <View style={styles.selectionBadge}>
              <MaterialCommunityIcons
                name="check-circle"
                size={15}
                color={COLORS.success}
              />
              <Text style={styles.selectionText}>{selectedTeacher.name}</Text>
            </View>
          )}
        </View>

        {/* ── Grade picker card ── */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="google-classroom"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.sectionTitle}>Grade</Text>
            <View style={styles.requiredBadge}>
              <Text style={styles.requiredText}>Required</Text>
            </View>
          </View>

          <View style={styles.pickerWrap}>
            <Picker
              selectedValue={gradeId}
              onValueChange={setGradeId}
              style={styles.picker}
              dropdownIconColor={COLORS.portal.classTeacher.accent}
            >
              <Picker.Item
                label="Select a grade..."
                value=""
                color={COLORS.textMuted}
              />
              {grades.map((g: any) => (
                <Picker.Item
                  key={g.id}
                  label={g.name}
                  value={g.id}
                  color={COLORS.textPrimary}
                />
              ))}
            </Picker>
          </View>

          {selectedGrade && (
            <View style={styles.selectionBadge}>
              <MaterialCommunityIcons
                name="check-circle"
                size={15}
                color={COLORS.success}
              />
              <Text style={styles.selectionText}>{selectedGrade.name}</Text>
            </View>
          )}
        </View>

        {/* ── Assignment summary (visible when both selected) ── */}
        {isFormValid && (
          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <MaterialCommunityIcons
                name="text-box-check-outline"
                size={16}
                color={COLORS.primaryLight}
              />
              <Text style={styles.summaryTitle}>Assignment Summary</Text>
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Teacher</Text>
              <Text style={styles.summaryValue}>{selectedTeacher?.name}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Grade</Text>
              <Text style={styles.summaryValue}>{selectedGrade?.name}</Text>
            </View>
          </View>
        )}

        {/* ── Submit ── */}
        <Button
          mode="contained"
          onPress={handleSubmit}
          loading={submitting}
          disabled={!isFormValid || submitting}
          style={styles.submitBtn}
          contentStyle={styles.submitBtnContent}
          labelStyle={styles.submitBtnLabel}
          buttonColor={
            isFormValid ? COLORS.portal.classTeacher.accent : COLORS.grey300
          }
          icon="account-check-outline"
        >
          {isFormValid ? "Assign Class Teacher" : "Select Both Fields"}
        </Button>

        <Text style={styles.infoText}>
          Class teachers manage student attendance and academic progress for
          their assigned grade.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
  },

  // ── Hero (identical structure to SchoolAdmin) ──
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

  // ── Scroll body ──
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING["10"],
  },

  // ── Section card ──
  sectionCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    ...SHADOW.sm,
    gap: SPACING.sm,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  sectionTitle: {
    flex: 1,
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tight_ls,
  },
  requiredBadge: {
    backgroundColor: COLORS.errorBg,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 2,
    borderRadius: RADIUS.badge,
  },
  requiredText: {
    fontSize: 10,
    fontWeight: FONT.bold,
    color: COLORS.error,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  // ── Picker ──
  pickerWrap: {
    backgroundColor: COLORS.bgSurface,
    borderRadius: RADIUS.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  picker: {
    height: 52,
  },

  // ── Selection badge ──
  selectionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.successBg,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    alignSelf: "flex-start",
  },
  selectionText: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.success,
  },

  // ── Summary card ──
  summaryCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    gap: SPACING.sm,
    ...SHADOW.sm,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  summaryTitle: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.primarySoft,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: FONT.sm,
    color: COLORS.primarySoft,
  },
  summaryValue: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.white,
  },

  // ── Submit button ──
  submitBtn: {
    borderRadius: RADIUS.button,
    marginTop: SPACING.xs,
  },
  submitBtnContent: {
    height: 52,
  },
  submitBtnLabel: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    letterSpacing: FONT.wide,
  },

  // ── Info text ──
  infoText: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
    textAlign: "center",
    lineHeight: FONT.xs * 1.7,
    paddingHorizontal: SPACING.lg,
  },
});
