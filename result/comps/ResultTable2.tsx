import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Subject {
  id: number;
  name: string;
}

interface Result {
  id: number;
  rubric: string;
  score: number;
  subject: Subject;
}

interface ResultSet {
  id: number;
  academicYear: string;
  term: string;
  results: Result[];
}

interface ResultTableProps {
  set: ResultSet;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getRubricStyle(rubric: string) {
  const r = rubric?.toUpperCase();
  if (r === "EE" || r === "ME")   return styles.rubricGreen;
  if (r === "AE")                  return styles.rubricAmber;
  if (r === "BE")                  return styles.rubricRed;
  return styles.rubricGray;
}

function getScoreColor(score: number): string {
  if (score >= 75) return "#16a34a";
  if (score >= 50) return "#d97706";
  return "#dc2626";
}

function average(results: Result[]): number {
  if (!results?.length) return 0;
  return results.reduce((sum, r) => sum + r.score, 0) / results.length;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function ResultTable({ set }: ResultTableProps) {
  const avg = average(set.results);

  return (
    <View style={styles.card}>

      {/* Card header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.term}>{set.term}</Text>
          <Text style={styles.year}>{set.academicYear}</Text>
        </View>
        <View style={styles.avgWrap}>
          <Text style={[styles.avgValue, { color: getScoreColor(avg) }]}>
            {avg.toFixed(1)}%
          </Text>
          <Text style={styles.avgLabel}>avg</Text>
        </View>
      </View>

      {/* Table */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>

          {/* Table head */}
          <View style={[styles.row, styles.headRow]}>
            <Text style={[styles.cell, styles.subjectCell, styles.headText]}>
              Subject
            </Text>
            <Text style={[styles.cell, styles.scoreCell, styles.headText]}>
              Score
            </Text>
            <Text style={[styles.cell, styles.rubricCellWrap, styles.headText]}>
              Rubric
            </Text>
          </View>

          {/* Table rows */}
          {set.results?.map((res, index) => (
            <View
              key={res.id}
              style={[styles.row, index % 2 === 0 ? styles.rowEven : styles.rowOdd]}
            >
              <Text
                style={[styles.cell, styles.subjectCell, styles.subjectText]}
                numberOfLines={1}
              >
                {res.subject.name}
              </Text>

              <Text
                style={[
                  styles.cell,
                  styles.scoreCell,
                  styles.scoreText,
                  { color: getScoreColor(res.score) },
                ]}
              >
                {res.score}
              </Text>

              <View style={[styles.cell, styles.rubricCellWrap]}>
                <View style={[styles.rubricBadge, getRubricStyle(res.rubric)]}>
                  <Text style={styles.rubricText}>{res.rubric}</Text>
                </View>
              </View>
            </View>
          ))}

          {/* Footer: average row */}
          <View style={[styles.row, styles.footRow]}>
            <Text style={[styles.cell, styles.subjectCell, styles.footText]}>
              Average
            </Text>
            <Text
              style={[
                styles.cell,
                styles.scoreCell,
                styles.footText,
                { color: getScoreColor(avg) },
              ]}
            >
              {avg.toFixed(1)}
            </Text>
            <View style={[styles.cell, styles.rubricCellWrap]} />
          </View>

        </View>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#eef2f6",
    marginBottom: 16,
    overflow: "hidden",
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eef2f6",
  },
  term: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
  },
  year: {
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 2,
  },
  avgWrap: {
    alignItems: "flex-end",
  },
  avgValue: {
    fontSize: 20,
    fontWeight: "700",
  },
  avgLabel: {
    fontSize: 11,
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  // Table
  table: {
    flex: 1,
    width: "100%",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    width: "100%",
  },
  headRow: {
    paddingVertical: 8,
    backgroundColor: "#f8fafc",
    borderBottomWidth: 1,
    borderBottomColor: "#eef2f6",
  },
  rowEven: {
    backgroundColor: "#ffffff",
    paddingVertical: 11,
  },
  rowOdd: {
    backgroundColor: "#fafbfc",
    paddingVertical: 11,
  },
  footRow: {
    paddingVertical: 11,
    borderTopWidth: 1,
    borderTopColor: "#eef2f6",
    backgroundColor: "#f8fafc",
  },

  // Cells
  cell: {
    paddingHorizontal: 6,
  },
  subjectCell: {
    flex: 2,
  },
  scoreCell: {
    flex: 1,
    alignItems: "flex-end",
  },
  rubricCellWrap: {
    flex: 1,
    alignItems: "center",
  },

  // Text styles
  headText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  subjectText: {
    fontSize: 14,
    color: "#1e293b",
  },
  scoreText: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
  },
  footText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
  },

  // Rubric badges
  rubricBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    alignItems: "center",
    minWidth: 44,
  },
  rubricText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  rubricGreen: {
    backgroundColor: "#dcfce7",
  },
  rubricAmber: {
    backgroundColor: "#fef9c3",
  },
  rubricRed: {
    backgroundColor: "#fee2e2",
  },
  rubricGray: {
    backgroundColor: "#f1f5f9",
  },
});
