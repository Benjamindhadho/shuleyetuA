import { ScrollView, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useQuery } from "@apollo/client/react";

import { GET_STUDENT_RESULTS } from "@/graphql/result/queries";
import { LoadingState } from "@/common/comps/LoadingState";
import { StudentResultsOverview } from "@/result/components/StudentResultsOverview";

export default function StudentResultsPage() {
  const { id } = useLocalSearchParams();

  const studentId = Number(Array.isArray(id) ? id[0] : id);
  const isValidId = !isNaN(studentId);

  const { data, loading, error } = useQuery(GET_STUDENT_RESULTS, {
    variables: { studentId },
    skip: !isValidId,
  });

  if (!isValidId) return <Text>Invalid student</Text>;
  if (loading) return <LoadingState text="Loading results..." />;
  if (error) return <Text>Failed to load results</Text>;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#f1f5f9" }}
      contentContainerStyle={{ padding: 16 }}
      showsVerticalScrollIndicator={false}
    >
      <StudentResultsOverview resultsData={data?.getStudentResults ?? []} />
    </ScrollView>
  );
}
