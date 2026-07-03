import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Result, getScoreColor, getRubricVariant } from "@/result/utils/resultUtils";

interface Props {
  result: Result;
}

export function ResultRow({ result }: Props) {
  const variant = getRubricVariant(result.rubric);

  return (
    <View style={styles.row}>
      <Text style={[styles.subject]} numberOfLines={1}>
        {result.subject.name}
      </Text>

      <Text style={[styles.score, { color: getScoreColor(result.score) }]}>
        {result.score}
      </Text>

      <View style={styles.rubricWrap}>
        <View style={[styles.badge, styles[variant]]}>
          <Text style={styles.rubricText}>{result.rubric}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 11,
  },

  subject: {
    flex: 2,
    fontSize: 14,
    color: "#1e293b",
  },

  score: {
    flex: 1,
    textAlign: "right",
    fontWeight: "600",
  },

  rubricWrap: {
    flex: 1,
    alignItems: "center",
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    minWidth: 44,
    alignItems: "center",
  },

  rubricText: {
    fontSize: 12,
    fontWeight: "700",
  },

  green: { backgroundColor: "#dcfce7" },
  amber: { backgroundColor: "#fef9c3" },
  red: { backgroundColor: "#fee2e2" },
  gray: { backgroundColor: "#f1f5f9" },
});
