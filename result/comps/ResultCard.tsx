import { Text, StyleSheet } from "react-native";
import { Card } from "react-native-paper";
import { ResultTable } from "@/result/components/ResultTable";

interface ResultCardProps {
  set: {
    id: number;
    term: string;
    academicYear: string;
    results: {
      id: number;
      rubric: string;
      score: number;
      subject: { id: number; name: string };
    }[];
  };
}

export function ResultCard({ set }: ResultCardProps) {
  return <ResultTable set={set} />;
}
