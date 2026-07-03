import { View, Text} from "react-native";
import { StudentsList } from "@/schoolAdmin/students/StudentsList";


export function CTResultsTab({ students = [] }) {
  return (
    <View>
    <Text> Please choose a student to view results </Text>
      <StudentsList students={students} routePath="result/[id]" />
    </View>
  );
}
