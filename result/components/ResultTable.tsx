import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";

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
    <Card mode="outlined" style={styles.card}>
      <ResultCardHeader
        term={set.term}
        academicYear={set.academicYear}
        averageScore={avg}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>

          {/* header row */}
          <View style={styles.headRow}>
            <Text style={styles.head}>Subject</Text>
            <Text style={styles.head}>Score</Text>
            <Text style={styles.head}>Rubric</Text>
          </View>

          {set.results.map((r) => (
            <ResultRow key={r.id} result={r} />
          ))}

          <ResultFooter averageScore={avg} />
        </View>
      </ScrollView>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },

  table: {
    width: "100%",
  },

  headRow: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#f5f5f5",
  },

  head: {
    flex: 1,
    fontSize: 12,
    fontWeight: "700",
    color: "#666",
    paddingHorizontal: 40,
    textTransform: "uppercase",
  },
});
