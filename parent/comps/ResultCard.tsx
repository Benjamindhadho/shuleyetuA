import { Text } from "react-native";
import { Card } from "@/parent/comps/Card";
import { SubjectItem } from "@/parent/comps/SubjectItem";

export function ResultCard({ set }) {
  return (
    <Card>
      <Text >
        {set.term} - {set.academicYear}
      </Text>

      {set.results?.map((res) => (
        <SubjectItem key={res.id} res={res} />
      ))}
    </Card>
  );
}
