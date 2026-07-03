import { FlatList } from "react-native";
import { TeacherCard } from "./TeacherCard";

// ✅ reuse
import { EmptyState } from "@/parent/comps/EmptyState";

export function TeachersList({ teachers }) {
  if (!teachers.length) {
    return <EmptyState text="No teachers found." />;
  }

  return (
    <FlatList
      data={teachers}
      keyExtractor={(item, i) => i.toString()}
      renderItem={({ item }) => <TeacherCard teacher={item} />}
    />
  );
}



