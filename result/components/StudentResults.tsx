import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import {
  Card,
  Text,
  Surface,
  Avatar,
  ProgressBar,
  Divider,
} from "react-native-paper";

// --- Types ---
interface Subject {
  id: string;
  name: string;
}

interface Result {
  id: number;
  rubric: string;
  score: number;
  subject: Subject;
}

interface ExamInfo {
  academicYear: string;
  examType: string;
  id: string | number;
  term: string;
  title: string;
}

interface TermResult {
  id: number;
  exam: ExamInfo;
  results: Result[];
}

interface StudentResultsData {
  getStudentResults: TermResult[];
}

// --- Sample Data ---
const sampleData: StudentResultsData = {
  data: {
    getStudentResults: [
      {
        id: 3,
        exam: {
          academicYear: "2026",
          examType: "MID_TERM",
          id: 101,
          term: "term_1",
          title: "Mid Term 1",
        },
        results: [
          { id: 7, rubric: "EE", score: 90, subject: { id: "2", name: "English" } },
        ],
      },
      {
        id: 5,
        exam: {
          academicYear: "2026",
          examType: "END_TERM",
          id: 102,
          term: "TERM2",
          title: "End Term 2",
        },
        results: [
          { id: 11, rubric: "EE", score: 80, subject: { id: "2", name: "English" } },
          { id: 12, rubric: "ME", score: 70, subject: { id: "3", name: "Language" } },
          { id: 13, rubric: "AE", score: 56, subject: { id: "1", name: "Mathematics" } },
        ],
      },
      {
        id: 4,
        exam: {
          academicYear: "2026",
          examType: "MID_TERM",
          id: 103,
          term: "TERM1",
          title: "Mid Term 1",
        },
        results: [
          { id: 9, rubric: "EE", score: 80, subject: { id: "2", name: "English" } },
          { id: 10, rubric: "EE", score: 70, subject: { id: "3", name: "Language" } },
          { id: 8, rubric: "ME", score: 56, subject: { id: "1", name: "Mathematics" } },
        ],
      },
    ],
  },
};

// --- Helpers ---
export const formatTerm = (term: string): string => {
  const normalized = term.toUpperCase().replace("_", "");
  const match = normalized.match(/TERM(\d)/);
  if (match) return `Term ${match[1]}`;
  return term;
};

export const getRubricConfig = (
  rubric: string
): { label: string; color: string; bg: string; description: string } => {
  switch (rubric.toUpperCase()) {
    case "EE":
      return {
        label: "EE",
        color: "#16a34a",
        bg: "#dcfce7",
        description: "Exceeds Expectation",
      };
    case "ME":
      return {
        label: "ME",
        color: "#2563eb",
        bg: "#dbeafe",
        description: "Meets Expectation",
      };
    case "AE":
      return {
        label: "AE",
        color: "#d97706",
        bg: "#fef3c7",
        description: "Approaches Expectation",
      };
    case "BE":
      return {
        label: "BE",
        color: "#dc2626",
        bg: "#fee2e2",
        description: "Below Expectation",
      };
    default:
      return { label: rubric, color: "#6b7280", bg: "#f3f4f6", description: rubric };
  }
};

export const getScoreColor = (score: number): string => {
  if (score >= 80) return "#16a34a";
  if (score >= 65) return "#2563eb";
  if (score >= 50) return "#d97706";
  return "#dc2626";
};

export const getSubjectInitial = (name: string): string => name.charAt(0).toUpperCase();

export const getSubjectColor = (id: string): string => {
  const colors = ["#6366f1", "#0891b2", "#059669", "#dc2626", "#d97706", "#7c3aed"];
  return colors[parseInt(id) % colors.length];
};

export const calcAverage = (results: Result[]): number => {
  if (!results.length) return 0;
  return Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length);
};

// Deduplicate & sort terms: TERM1, TERM2, TERM3...
export const normalizeAndSortTerms = (terms: TermResult[]): TermResult[] => {
  if (!terms || !Array.isArray(terms)) return []; // Guard against null/undefined

  const seen = new Map<string, TermResult>();
  for (const t of terms) {
    // Use optional chaining ?. to prevent the "undefined" error
    const termValue = t.exam?.term; 
    if (!termValue) continue; // Skip if no term data exists

    const key = termValue.toUpperCase().replace("_", "");
    if (!seen.has(key)) seen.set(key, t);
  }

  return Array.from(seen.values()).sort((a, b) => {
    const aNum = parseInt(a.exam?.term.replace(/\D/g, "")) || 0;
    const bNum = parseInt(b.exam?.term.replace(/\D/g, "")) || 0;
    return aNum - bNum;
  });
};

// --- Subject Result Row ---
export const SubjectRow: React.FC<{ result: Result; isLast: boolean }> = ({ result, isLast }) => {
  const rubric = getRubricConfig(result.rubric);
  const subjectColor = getSubjectColor(result.subject.id);

  return (
    <>
      <View style={styles.subjectRow}>
        {/* Avatar */}
        <Avatar.Text
          size={38}
          label={getSubjectInitial(result.subject.name)}
          style={[styles.subjectAvatar, { backgroundColor: subjectColor + "22" }]}
          labelStyle={[styles.subjectAvatarLabel, { color: subjectColor }]}
        />

        {/* Name & rubric */}
        <View style={styles.subjectInfo}>
          <Text variant="titleSmall" style={styles.subjectName}>
            {result.subject.name}
          </Text>
          <Text variant="bodySmall" style={[styles.rubricDesc, { color: rubric.color }]}>
            {rubric.description}
          </Text>
        </View>

        {/* Score + badge */}
        <View style={styles.subjectScoreGroup}>
          <Text variant="titleMedium" style={[styles.scoreText, { color: getScoreColor(result.score) }]}>
            {result.score}
          </Text>
          <View style={[styles.rubricBadge, { backgroundColor: rubric.bg }]}>
            <Text style={[styles.rubricBadgeText, { color: rubric.color }]}>
              {rubric.label}
            </Text>
          </View>
        </View>
      </View>

      {/* Score bar */}
      <View style={styles.scoreBarWrapper}>
        <ProgressBar
          progress={result.score / 100}
          color={getScoreColor(result.score)}
          style={styles.scoreBar}
        />
      </View>

      {!isLast && <Divider style={styles.rowDivider} />}
    </>
  );
};

// --- Term Card ---
export const TermCard: React.FC<{ term: TermResult; defaultExpanded?: boolean }> = ({
  term,
  defaultExpanded = false,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const avg = calcAverage(term.results);
  const avgColor = getScoreColor(avg);

  return (
    <Card style={styles.card} elevation={2} mode="elevated">
      {/* Collapsible Header */}
      <TouchableOpacity
        onPress={() => setExpanded((v) => !v)}
        activeOpacity={0.7}
        style={styles.cardHeader}
      >
        <View style={styles.headerLeft}>
          <Surface style={[styles.termBadge, { backgroundColor: avgColor + "18" }]} elevation={0}>
            <Text style={[styles.termBadgeText, { color: avgColor }]}>
              {formatTerm(term.exam.term)}
            </Text>
          </Surface>
          <View>
            <Text variant="titleMedium" style={styles.termTitle}>
              {term.exam.academicYear} · {formatTerm(term.exam.term)}
            </Text>
            <Text variant="bodySmall" style={styles.termSubtitle}>
              {term.results.length} subject{term.results.length !== 1 ? "s" : ""}
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.avgBlock}>
            <Text variant="headlineSmall" style={[styles.avgScore, { color: avgColor }]}>
              {avg}
            </Text>
            <Text variant="bodySmall" style={styles.avgLabel}>avg</Text>
          </View>
          <Text style={[styles.chevron, { color: "#94a3b8" }]}>
            {expanded ? "▲" : "▼"}
          </Text>
        </View>
      </TouchableOpacity>

      {/* Expanded Content */}
      {expanded && (
        <Card.Content style={styles.cardContent}>
          <Divider style={styles.headerDivider} />
          {term.results.map((result, idx) => (
            <SubjectRow
              key={result.id}
              result={result}
              isLast={idx === term.results.length - 1}
            />
          ))}
        </Card.Content>
      )}
    </Card>
  );
};

// --- Legend ---
export const RubricLegend: React.FC = () => {
  const rubrics = ["EE", "ME", "AE", "BE"];
  return (
    <Surface style={styles.legendSurface} elevation={0}>
      <Text variant="labelSmall" style={styles.legendTitle}>RUBRIC KEY</Text>
      <View style={styles.legendRow}>
        {rubrics.map((r) => {
          const cfg = getRubricConfig(r);
          return (
            <View key={r} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: cfg.color }]} />
              <Text variant="bodySmall" style={styles.legendText}>
                {cfg.label} — {cfg.description}
              </Text>
            </View>
          );
        })}
      </View>
    </Surface>
  );
};

// --- Main Screen ---
const StudentResultsScreen: React.FC<{ data?: StudentResultsData }> = ({
  data = sampleData,
}) => {
  const terms = normalizeAndSortTerms(data.data.getStudentResults);
  const overallAvg = Math.round(
    terms.flatMap((t) => t.results).reduce((s, r) => s + r.score, 0) /
      Math.max(terms.flatMap((t) => t.results).length, 1)
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Screen Header */}
      <View style={styles.screenHeader}>
        <View>
          <Text variant="headlineSmall" style={styles.screenTitle}>
            Academic Results
          </Text>
          <Text variant="bodyMedium" style={styles.screenSubtitle}>
            {terms.length} term{terms.length !== 1 ? "s" : ""} · Overall avg{" "}
            <Text style={{ color: getScoreColor(overallAvg), fontWeight: "700" }}>
              {overallAvg}
            </Text>
          </Text>
        </View>
        <Surface style={[styles.overallBadge, { backgroundColor: getScoreColor(overallAvg) }]} elevation={3}>
          <Text style={styles.overallScore}>{overallAvg}</Text>
          <Text style={styles.overallLabel}>Overall</Text>
        </Surface>
      </View>

      {/* Legend */}
      <RubricLegend />

      {/* Term Cards */}
      {terms.map((term, idx) => (
        <TermCard key={term.id} term={term} defaultExpanded={idx === 0} />
      ))}
    </ScrollView>
  );
};

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },

  // Screen header
  screenHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  screenTitle: {
    fontWeight: "700",
    color: "#0f172a",
  },
  screenSubtitle: {
    color: "#64748b",
    marginTop: 2,
  },
  overallBadge: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: "center",
    minWidth: 72,
  },
  overallScore: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    lineHeight: 26,
  },
  overallLabel: {
    fontSize: 11,
    color: "#fff",
    opacity: 0.85,
    fontWeight: "600",
    letterSpacing: 0.5,
  },

  // Legend
  legendSurface: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  legendTitle: {
    color: "#94a3b8",
    letterSpacing: 1,
    marginBottom: 8,
    fontWeight: "700",
  },
  legendRow: {
    gap: 4,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 2,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    color: "#475569",
  },

  // Card
  card: {
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  termBadge: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  termBadgeText: {
    fontWeight: "800",
    fontSize: 13,
  },
  termTitle: {
    fontWeight: "700",
    color: "#0f172a",
  },
  termSubtitle: {
    color: "#94a3b8",
    marginTop: 1,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avgBlock: {
    alignItems: "center",
  },
  avgScore: {
    fontWeight: "800",
    lineHeight: 28,
  },
  avgLabel: {
    color: "#94a3b8",
    fontSize: 11,
    lineHeight: 14,
  },
  chevron: {
    fontSize: 12,
  },
  headerDivider: {
    backgroundColor: "#f1f5f9",
    marginBottom: 8,
  },
  cardContent: {
    paddingTop: 0,
    paddingBottom: 8,
  },

  // Subject row
  subjectRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 10,
  },
  subjectAvatar: {
    borderRadius: 10,
  },
  subjectAvatarLabel: {
    fontWeight: "800",
    fontSize: 15,
  },
  subjectInfo: {
    flex: 1,
  },
  subjectName: {
    fontWeight: "700",
    color: "#1e293b",
  },
  rubricDesc: {
    marginTop: 1,
    fontSize: 12,
  },
  subjectScoreGroup: {
    alignItems: "flex-end",
    gap: 4,
  },
  scoreText: {
    fontWeight: "800",
    fontSize: 20,
    lineHeight: 24,
  },
  rubricBadge: {
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  rubricBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  scoreBarWrapper: {
    paddingLeft: 48,
    marginTop: -4,
    marginBottom: 4,
  },
  scoreBar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "#f1f5f9",
  },
  rowDivider: {
    backgroundColor: "#f8fafc",
    marginVertical: 2,
  },
});

export default StudentResultsScreen;
