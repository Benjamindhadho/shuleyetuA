import React, { useEffect } from "react";
import { View } from "react-native";
import { useQuery } from "@apollo/client/react";

import { GET_STUDENT_RESULTS } from "@/graphql/result/queries";
import { LoadingState } from "@/common/comps/LoadingState";
import { ErrorState } from "@/common/comps/ErrorState";
import { StudentResultsOverview } from "@/result/components/StudentResultsOverview";

interface Props {
  studentId: number;
}

export function ResultsTab({ studentId }: Props) {
  const { data, loading, error } = useQuery(GET_STUDENT_RESULTS, {
    variables: { studentId },
    skip: !studentId,
  });


  if (loading) return <LoadingState text="Loading results..." />;
  if (error) return <ErrorState message={error.message} />;

  return (
    <View>
      <StudentResultsOverview
        resultsData={data?.getStudentResults ?? []}
      />
    </View>
  );
}
