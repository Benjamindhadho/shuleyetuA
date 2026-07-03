import React, { useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";
import { Text, TextInput, ActivityIndicator } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useStudentsByGrade } from "@/student/hooks/useStudentsByGrade";
import { useSubmitResults } from "@/result/hooks/useSubmitResults";
import { useExamsByGrade, Exam } from "@/result/hooks/useExamsByGrade";
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const EXAM_TYPE_LABELS: Record<string, string> = {
  CAT: "Class Assessment",
  MID: "Mid Term",
  END: "End Term",
  MOCK: "Mock Exam",
  OTHER: "Other",
};

const EXAM_TYPE_ICONS: Record<string, string> = {
  CAT: "clipboard-list-outline",
  MID: "calendar-clock-outline",
  END: "school-outline",
  MOCK: "file-document-edit-outline",
  OTHER: "dots-horizontal-circle-outline",
};

const EXAM_TYPE_COLORS: Record<string, string> = {
  CAT: COLORS.info,
  MID: COLORS.warning,
  END: COLORS.primary,
  MOCK: COLORS.accent,
  OTHER: COLORS.grey500,
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function ResultEntryScreen() {
  const router = useRouter();
  const { assignmentId, gradeId, subjectName } = useLocalSearchParams();

  const grade = Number(Array.isArray(gradeId) ? gradeId[0] : gradeId);
  const assignment = Number(Array.isArray(assignmentId) ? assignmentId[0] : assignmentId);
  const subject = Array.isArray(subjectName) ? subjectName[0] : subjectName;

  const { students, loading: studentsLoading } = useStudentsByGrade(grade);
  const { exams, loading: examsLoading } = useExamsByGrade(grade);
  const { submit, loading: submitting } = useSubmitResults();

  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [examPickerOpen, setExamPickerOpen] = useState(false);
  const [scores, setScores] = useState<Record<number, string>>({});

  const handleChange = (studentId: number, value: string) => {
    const clean = value.replace(/[^0-9]/g, "").slice(0, 3);
    setScores((prev) => ({ ...prev, [studentId]: clean }));
  };

  const handleSubmit = async () => {
    if (!selectedExam) return;

    const payload = Object.entries(scores)
      .filter(([, score]) => score.trim() !== "" && !isNaN(Number(score)))
      .map(([studentId, score]) => ({
        studentId: Number(studentId),
        score: parseFloat(score),
      }))
      .filter((item) => !isNaN(item.score));

    if (payload.length === 0) return;

    await submit({
      assignmentId: assignment,
      examId: selectedExam.id,
      scores: payload,
    });
  };

  const filledCount = Object.values(scores).filter((s) => s !== "").length;
  const totalCount = students?.length ?? 0;
  const isReady = !!selectedExam && filledCount > 0;

  if (studentsLoading || examsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={90}
    >
      {/* ── Hero ── */}
      <View style={styles.hero}>
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />
        <View style={styles.heroContent}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={20} color={COLORS.white} />
          </TouchableOpacity>
          <View style={styles.heroMain}>
            <View style={styles.subjectBadge}>
              <MaterialCommunityIcons name="book-open-outline" size={14} color={COLORS.primaryLight} />
              <Text style={styles.subjectBadgeText}>Result Entry</Text>
            </View>
            <Text style={styles.heroTitle}>{subject}</Text>
            <View style={styles.progressPill}>
              <MaterialCommunityIcons name="pencil-outline" size={13} color={COLORS.primarySoft} />
              <Text style={styles.progressText}>
                {filledCount} / {totalCount} filled
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* ── Exam Selector ── */}
      <View style={styles.examSelectorWrap}>
        <Text style={styles.examSelectorLabel}>Exam</Text>
        <TouchableOpacity
          style={[
            styles.examSelector,
            selectedExam && { borderColor: COLORS.primaryLight, borderWidth: 1.5 },
          ]}
          onPress={() => setExamPickerOpen(true)}
          activeOpacity={0.8}
        >
          {selectedExam ? (
            <View style={styles.examSelectorSelected}>
              <View
                style={[
                  styles.examTypeChip,
                  { backgroundColor: `${EXAM_TYPE_COLORS[selectedExam.examType]}18` },
                ]}
              >
                <MaterialCommunityIcons
                  name={EXAM_TYPE_ICONS[selectedExam.examType] as any}
                  size={14}
                  color={EXAM_TYPE_COLORS[selectedExam.examType]}
                />
                <Text
                  style={[
                    styles.examTypeChipText,
                    { color: EXAM_TYPE_COLORS[selectedExam.examType] },
                  ]}
                >
                  {EXAM_TYPE_LABELS[selectedExam.examType]}
                </Text>
              </View>
              <View style={styles.examSelectorMeta}>
                <Text style={styles.examSelectorTitle}>
                  {selectedExam.title || `${selectedExam.term} ${selectedExam.academicYear}`}
                </Text>
                <Text style={styles.examSelectorSub}>
                  {selectedExam.term} · {selectedExam.academicYear}
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.examSelectorPlaceholder}>
              <MaterialCommunityIcons name="calendar-search" size={18} color={COLORS.textMuted} />
              <Text style={styles.examSelectorPlaceholderText}>Select an exam...</Text>
            </View>
          )}
          <MaterialCommunityIcons
            name="chevron-down"
            size={20}
            color={selectedExam ? COLORS.primary : COLORS.textMuted}
          />
        </TouchableOpacity>
      </View>

      {/* ── Student Score List ── */}
      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          !selectedExam ? (
            <View style={styles.examPromptBanner}>
              <MaterialCommunityIcons name="information-outline" size={16} color={COLORS.info} />
              <Text style={styles.examPromptText}>
                Select an exam above to start entering scores
              </Text>
            </View>
          ) : null
        }
        renderItem={({ item, index }) => {
          const score = scores[item.id] ?? "";
          const scoreNum = Number(score);
          const hasScore = score !== "";
          const scoreColor = hasScore
            ? scoreNum >= 80
              ? COLORS.success
              : scoreNum >= 50
              ? COLORS.warning
              : COLORS.error
            : COLORS.textMuted;

          return (
            <View style={[styles.studentRow, !selectedExam && styles.studentRowDisabled]}>
              <View style={styles.studentInfo}>
                <View style={styles.indexBadge}>
                  <Text style={styles.indexText}>{index + 1}</Text>
                </View>
                <Text style={styles.studentName} numberOfLines={1}>
                  {item.name}
                </Text>
              </View>
              <View style={styles.inputWrap}>
                <TextInput
                  mode="outlined"
                  keyboardType="numeric"
                  value={score}
                  onChangeText={(text) => handleChange(item.id, text)}
                  placeholder="—"
                  placeholderTextColor={COLORS.textMuted}
                  style={styles.scoreInput}
                  contentStyle={styles.scoreInputContent}
                  outlineStyle={[
                    styles.scoreInputOutline,
                    hasScore && { borderColor: scoreColor, borderWidth: 1.5 },
                  ]}
                  theme={{
                    colors: {
                      primary: COLORS.primaryLight,
                      background: COLORS.white,
                      onSurfaceVariant: COLORS.textSecondary,
                      outline: COLORS.border,
                      surface: COLORS.white,
                    },
                  }}
                  textColor={hasScore ? scoreColor : COLORS.textPrimary}
                  maxLength={3}
                  editable={!!selectedExam}
                />
                {hasScore && (
                  <Text style={[styles.scoreLabel, { color: scoreColor }]}>/100</Text>
                )}
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="account-off-outline" size={48} color={COLORS.textMuted} />
            <Text style={styles.emptyText}>No students in this grade</Text>
          </View>
        }
      />

      {/* ── Submit bar ── */}
      <View style={styles.submitBar}>
        <View style={styles.submitMeta}>
          <Text style={styles.submitMetaLabel}>
            {selectedExam
              ? `${selectedExam.term} · ${selectedExam.academicYear}`
              : "No exam selected"}
          </Text>
          <Text style={styles.submitMetaCount}>
            {filledCount} score{filledCount !== 1 ? "s" : ""} entered
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.submitBtn, !isReady && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={!isReady || submitting}
          activeOpacity={0.85}
        >
          {submitting ? (
            <ActivityIndicator size={18} color={COLORS.white} />
          ) : (
            <>
              <MaterialCommunityIcons name="check-circle-outline" size={18} color={COLORS.white} />
              <Text style={styles.submitBtnLabel}>Submit</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* ── Exam Picker Modal ── */}
      <Modal
        visible={examPickerOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setExamPickerOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Exam</Text>
              <TouchableOpacity
                style={styles.modalCloseBtn}
                onPress={() => setExamPickerOpen(false)}
              >
                <MaterialCommunityIcons name="close" size={20} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.modalScroll}
              contentContainerStyle={styles.modalScrollContent}
              showsVerticalScrollIndicator={false}
            >
              {exams.length === 0 ? (
                <View style={styles.modalEmpty}>
                  <MaterialCommunityIcons
                    name="calendar-remove-outline"
                    size={48}
                    color={COLORS.textMuted}
                  />
                  <Text style={styles.modalEmptyText}>No exams found for this grade</Text>
                </View>
              ) : (
                exams.map((exam) => {
                  const isSelected = selectedExam?.id === exam.id;
                  const color = EXAM_TYPE_COLORS[exam.examType] ?? COLORS.grey500;
                  const icon = EXAM_TYPE_ICONS[exam.examType] ?? "file-outline";

                  return (
                    <TouchableOpacity
                      key={exam.id}
                      style={[styles.examOption, isSelected && styles.examOptionSelected]}
                      onPress={() => {
                        setSelectedExam(exam);
                        setScores({});
                        setExamPickerOpen(false);
                      }}
                      activeOpacity={0.75}
                    >
                      <View style={[styles.examOptionIcon, { backgroundColor: `${color}18` }]}>
                        <MaterialCommunityIcons name={icon as any} size={22} color={color} />
                      </View>
                      <View style={styles.examOptionInfo}>
                        <Text style={styles.examOptionType}>
                          {EXAM_TYPE_LABELS[exam.examType] ?? exam.examType}
                        </Text>
                        {exam.title ? (
                          <Text style={styles.examOptionTitle}>{exam.title}</Text>
                        ) : null}
                        <Text style={styles.examOptionMeta}>
                          {exam.term} · {exam.academicYear}
                        </Text>
                      </View>
                      {isSelected && (
                        <MaterialCommunityIcons name="check-circle" size={22} color={COLORS.primary} />
                      )}
                    </TouchableOpacity>
                  );
                })
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bgScreen },

  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    backgroundColor: COLORS.bgScreen,
  },
  loadingText: { fontSize: FONT.sm, color: COLORS.textMuted, marginTop: SPACING.sm },

  // Hero
  hero: {
    backgroundColor: COLORS.primary,
    paddingTop: 52,
    paddingBottom: 24,
    paddingHorizontal: SPACING.pageGutter,
    overflow: "hidden",
    position: "relative",
  },
  heroCircle1: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.1,
    top: -50,
    right: -40,
  },
  heroCircle2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primaryLighter,
    opacity: 0.08,
    bottom: -20,
    left: -20,
  },
  heroContent: { zIndex: 2 },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    marginBottom: SPACING.md,
  },
  heroMain: { gap: SPACING.xs },
  subjectBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
  },
  subjectBadgeText: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.primarySoft,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  heroTitle: {
    fontSize: FONT["2xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    letterSpacing: FONT.tighter,
  },
  progressPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    marginTop: 4,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  progressText: { fontSize: FONT.xs, color: COLORS.primarySoft, fontWeight: FONT.medium },

  // Exam selector strip
  examSelectorWrap: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    backgroundColor: COLORS.bgCard,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  examSelectorLabel: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: SPACING.xs,
  },
  examSelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.bgScreen,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  examSelectorSelected: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginRight: SPACING.sm,
  },
  examTypeChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 3,
    borderRadius: RADIUS.xs,
  },
  examTypeChipText: { fontSize: FONT.xs, fontWeight: FONT.bold },
  examSelectorMeta: { flex: 1 },
  examSelectorTitle: { fontSize: FONT.base, fontWeight: FONT.semibold, color: COLORS.textPrimary },
  examSelectorSub: { fontSize: FONT.xs, color: COLORS.textMuted, marginTop: 1 },
  examSelectorPlaceholder: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    flex: 1,
  },
  examSelectorPlaceholderText: { fontSize: FONT.base, color: COLORS.textMuted },

  // Info banner
  examPromptBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.infoBg,
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.infoLight,
  },
  examPromptText: { fontSize: FONT.sm, color: COLORS.info, flex: 1 },

  // List
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: 120,
    gap: SPACING.sm,
  },
  studentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW.xs,
  },
  studentRowDisabled: { opacity: 0.45 },
  studentInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    flex: 1,
    marginRight: SPACING.sm,
  },
  indexBadge: {
    width: 28,
    height: 28,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.bgSurface,
    alignItems: "center",
    justifyContent: "center",
  },
  indexText: { fontSize: FONT.xs, fontWeight: FONT.bold, color: COLORS.textMuted },
  studentName: { flex: 1, fontSize: FONT.base, fontWeight: FONT.medium, color: COLORS.textPrimary },

  inputWrap: { flexDirection: "row", alignItems: "center", gap: 4 },
  scoreInput: { width: 72, height: 44, backgroundColor: COLORS.white },
  scoreInputContent: {
    fontSize: FONT.md,
    fontWeight: FONT.bold,
    textAlign: "center",
    paddingHorizontal: 4,
  },
  scoreInputOutline: { borderRadius: RADIUS.sm, borderColor: COLORS.border },
  scoreLabel: { fontSize: FONT.xs, fontWeight: FONT.medium, marginLeft: 2 },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    gap: SPACING.sm,
  },
  emptyText: { fontSize: FONT.sm, color: COLORS.textMuted },

  // Submit bar
  submitBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.bgCard,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOW.md,
  },
  submitMeta: { gap: 2 },
  submitMetaLabel: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
    fontWeight: FONT.medium,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  submitMetaCount: { fontSize: FONT.base, fontWeight: FONT.bold, color: COLORS.textPrimary },
  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.button,
    ...SHADOW.colored("#0c4a6e"),
  },
  submitBtnDisabled: { opacity: 0.5 },
  submitBtnLabel: { color: COLORS.white, fontSize: FONT.base, fontWeight: FONT.bold },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlayDark,
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: COLORS.bgCard,
    borderTopLeftRadius: RADIUS.modal,
    borderTopRightRadius: RADIUS.modal,
    paddingBottom: 32,
    maxHeight: "75%",
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.grey300,
    alignSelf: "center",
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: { fontSize: FONT.lg, fontWeight: FONT.bold, color: COLORS.textPrimary },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.bgSurface,
    alignItems: "center",
    justifyContent: "center",
  },
  modalScroll: { flex: 1 },
  modalScrollContent: { padding: SPACING.md, gap: SPACING.sm },
  modalEmpty: { alignItems: "center", paddingVertical: 48, gap: SPACING.sm },
  modalEmptyText: { fontSize: FONT.sm, color: COLORS.textMuted },

  // Exam options
  examOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    backgroundColor: COLORS.bgScreen,
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  examOptionSelected: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
    backgroundColor: COLORS.primaryBg,
  },
  examOptionIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  examOptionInfo: { flex: 1, gap: 2 },
  examOptionType: { fontSize: FONT.sm, fontWeight: FONT.bold, color: COLORS.textPrimary },
  examOptionTitle: { fontSize: FONT.base, color: COLORS.textSecondary },
  examOptionMeta: { fontSize: FONT.xs, color: COLORS.textMuted },
});
