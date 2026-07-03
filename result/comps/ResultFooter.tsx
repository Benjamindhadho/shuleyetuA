import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { getScoreColor } from "@/result/utils/resultUtils";

interface Props {
  averageScore: number;
}

export function ResultFooter({ averageScore }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>Average</Text>

      <Text style={[styles.value, { color: getScoreColor(averageScore) }]}>
        {averageScore.toFixed(1)}
      </Text>

      <View style={{ flex: 1 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderTopWidth: 1,
    borderTopColor: "#eef2f6",
    backgroundColor: "#f8fafc",
  },
  label: {
    flex: 2,
    fontWeight: "600",
  },
  value: {
    flex: 1,
    textAlign: "right",
    fontWeight: "600",
  },
});
