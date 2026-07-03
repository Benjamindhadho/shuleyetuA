import React from "react";
import { StyleSheet, View } from "react-native";
import { Text, Chip } from "react-native-paper";
import { Result, getRubricVariant, getScoreColor } from "@/result/utils/resultUtils";

interface Props {
  result: Result;
}

export function ResultRow({ result }: Props) {
  const variant = getRubricVariant(result.rubric);

  const chipColor =
    variant === "green"
      ? "#dcfce7"
      : variant === "amber"
      ? "#fef9c3"
      : variant === "red"
      ? "#fee2e2"
      : "#f1f5f9";

  return (
    <View style={styles.row}>
      <Text style={styles.subject} numberOfLines={1}>
        {result.subject.name}
      </Text>

      <Text style={[styles.score, { color: getScoreColor(result.score) }]}>
        {result.score}
      </Text>

      <Chip style={{ backgroundColor: chipColor }} textStyle={styles.chipText}>
        {result.rubric}
      </Chip>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
  },

  subject: {
    flex: 2,
  },

  score: {
    flex: 1,
    textAlign: "right",
    fontWeight: "600",
    paddingRight: 90,
  },

  chipText: {
    fontSize: 11,
    fontWeight: "700",
    paddingRight: 40,
  },
});
