import React from "react";
import { View, StyleSheet, ScrollView, Text } from "react-native";

import { average, Result } from "@/result/utils/resultUtils";
import { ResultCardHeader } from "./ResultCardHeader";
import { ResultRow } from "./ResultRow";
import { ResultFooter } from "./ResultFooter";

interface ResultSet {
  id: number;
  academicYear: string;
  term: string;
  results: Result[];
}

interface Props {
  set: ResultSet;
}

export function ResultTable({ set }: Props) {
  const avg = average(set.results);

  return (
    <View style={styles.card}>
      <ResultCardHeader
        term={set.term}
        academicYear={set.academicYear}
        averageScore={avg}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>

          {/* header row */}
          <View style={styles.headRow}>
            <Text style={styles.headCell}>Subject</Text>
            <Text style={styles.headCell}>Score</Text>
            <Text style={styles.headCell}>Rubric</Text>
          </View>

          {/* data rows */}
          {set.results.map((r) => (
            <ResultRow key={r.id} result={r} />
          ))}

          {/* footer */}
          <ResultFooter averageScore={avg} />

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#eef2f6",
    overflow: "hidden",
  },

  table: {
    width: "100%",
  },

  headRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#f8fafc",
    borderBottomWidth: 1,
    borderBottomColor: "#eef2f6",
  },

  headCell: {
    flex: 1,
    fontSize: 12,
    fontWeight: "600",
    color: "#64748b",
    textTransform: "uppercase",
  },
});
