import React from "react";
import { FlatList, View } from "react-native";
import { Text } from "react-native-paper";
import ExamCard from "./ExamCard";

interface ExamListProps {
  exams: {
    id: number;
    academicYear: string;
    term: string;
    title?: string;
    examType: string;
    createdAt: string;
  }[];
}

export default function ExamList({ exams }: ExamListProps) {
  if (!exams?.length) {
    return (
      <View style={{ marginTop: 40, alignItems: "center" }}>
        <Text>No exams available</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={exams}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ExamCard exam={item} />}
      contentContainerStyle={{ paddingVertical: 12 }}
      showsVerticalScrollIndicator={false}
    />
  );
}
