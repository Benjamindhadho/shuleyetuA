import React from "react";
import { StyleSheet, View } from "react-native";
import { Text, Divider } from "react-native-paper";
import { getScoreColor } from "@/result/utils/resultUtils";

interface Props {
  averageScore: number;
}

export function ResultFooter({ averageScore }: Props) {
  return (
    <>
      <Divider />

      <View style={styles.row}>
        <Text variant="labelLarge">Average</Text>

        <Text
          variant="labelLarge"
          style={{ color: getScoreColor(averageScore), fontWeight: "700" }}
        >
          {averageScore.toFixed(1)}
        </Text>

        <div style={{ flex: 1 }} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#fafafa",
  },
});
