import { FlatList } from "react-native";
import { StudentCard } from "./StudentCard";
import { EmptyState } from "@/parent/comps/EmptyState";

export function StudentsList({
  students = [],
  routePath = "/student/[id]", // 👈 default route
}) {
  if (!students.length) {
    return <EmptyState text="No students found." />;
  }

  return (
    <FlatList
      data={students}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <StudentCard
          student={item}
          routePath={routePath}   // 👈 passed through
        />
      )}
    />
  );
}
