import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text, useTheme } from "react-native-paper";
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
  const theme = useTheme();

  return (
    <Card mode="outlined" style={styles.headerCard}>
      <Card.Content style={styles.header}>
        <View>
          <Text variant="titleMedium">{term}</Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {academicYear}
          </Text>
        </View>

        <View style={styles.avgWrap}>
          <Text
            variant="titleLarge"
            style={{ color: getScoreColor(averageScore), fontWeight: "700" }}
          >
            {averageScore.toFixed(1)}%
          </Text>

          <Text variant="labelSmall">avg</Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  avgWrap: {
    alignItems: "flex-end",
  },
});
