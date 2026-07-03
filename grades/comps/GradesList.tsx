import { FlatList } from "react-native";
import { GradeCard } from "./GradeCard";
import { EmptyState } from "@/parent/comps/EmptyState";

export function GradesList({ grades }) {
  if (!grades.length) {
    return <EmptyState text="No grades available." />;
  }

  return (
    <FlatList
      data={grades}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <GradeCard grade={item} />}
    />
  );
}
