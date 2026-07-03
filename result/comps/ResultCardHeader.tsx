import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { getScoreColor } from "@/result/utils/resultUtils";

interface Props {
  term: string;
  academicYear: string;
  averageScore: number;
}

export function ResultCardHeader({
  term,
  academicYear,
  averageScore,
}: Props) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.term}>{term}</Text>
        <Text style={styles.year}>{academicYear}</Text>
      </View>

      <View style={styles.avgWrap}>
        <Text style={[styles.avgValue, { color: getScoreColor(averageScore) }]}>
          {averageScore.toFixed(1)}%
        </Text>
        <Text style={styles.avgLabel}>avg</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  },
});
