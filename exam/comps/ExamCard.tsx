import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface ExamCardProps {
  exam: {
    id: number;
    academicYear: string;
    term: string;
    title?: string;
    examType: string;
    createdAt: string;
  };
}

export default function ExamCard({ exam }: ExamCardProps) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <View>
            <Text variant="titleMedium" style={styles.title}>
              {exam.title || exam.examType}
            </Text>
            <Text style={styles.subTitle}>{exam.examType}</Text>
          </View>

          <MaterialCommunityIcons
            name="file-document-outline"
            size={26}
            color="#2563eb"
          />
        </View>

        <View style={styles.row}>
          <MaterialCommunityIcons name="calendar-month" size={16} color="#6b7280" />
          <Text style={styles.meta}>{exam.term}</Text>
        </View>

        <View style={styles.row}>
          <MaterialCommunityIcons name="calendar" size={16} color="#6b7280" />
          <Text style={styles.meta}>{exam.academicYear}</Text>
        </View>

        <View style={styles.row}>
          <MaterialCommunityIcons name="clock-outline" size={16} color="#6b7280" />
          <Text style={styles.meta}>
            {new Date(exam.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    borderRadius: 12,
    marginHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    alignItems: "center",
  },
  title: {
    fontWeight: "700",
  },
  subTitle: {
    color: "#6b7280",
    marginTop: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 6,
  },
  meta: {
    color: "#4b5563",
  },
});
