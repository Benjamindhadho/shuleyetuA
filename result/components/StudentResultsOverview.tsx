import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Surface } from "react-native-paper";

import {
  normalizeAndSortTerms,
  RubricLegend,
  TermCard,
  getScoreColor,
} from "@/result/components/StudentResults";

// --- Types ---
// Note: You can also export these from your StudentResults file and import them here 
// instead of redefining them, to keep your code DRY.
interface Result {
  id: number;
  rubric: string;
  score: number;
  subject: {
    id: string;
    name: string;
  };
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

interface Props {
  resultsData: TermResult[];
}

export function StudentResultsOverview({ resultsData }: Props) {
  const terms = normalizeAndSortTerms(resultsData);
  
  const allResults = terms.flatMap((t: TermResult) => t.results);

  const overallAvg = Math.round(
    allResults.reduce((sum: number, r: Result) => sum + r.score, 0) /
      Math.max(allResults.length, 1)
  );

  return (
    <View>
      {/* Header Summary */}
      <View style={styles.screenHeader}>
        <View>
          <Text variant="headlineSmall" style={styles.screenTitle}>
            Academic Results
          </Text>

          <Text variant="bodyMedium" style={styles.screenSubtitle}>
            {terms.length} term{terms.length !== 1 ? "s" : ""} · Overall avg{" "}
            <Text
              style={{
                color: getScoreColor(overallAvg),
                fontWeight: "700",
              }}
            >
              {overallAvg}
            </Text>
          </Text>
        </View>

        <Surface
          style={[
            styles.overallBadge,
            { backgroundColor: getScoreColor(overallAvg) },
          ]}
          elevation={3}
        >
          <Text style={styles.overallScore}>{overallAvg}</Text>
          <Text style={styles.overallLabel}>Overall</Text>
        </Surface>
      </View>

      {/* Legend */}
      <RubricLegend />

      {/* Term Cards */}
      {terms.map((term: TermResult, idx: number) => (
        <TermCard key={term.id} term={term} defaultExpanded={idx === 0} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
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
  },
});
