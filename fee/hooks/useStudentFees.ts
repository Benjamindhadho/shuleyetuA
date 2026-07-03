import { useQuery } from "@apollo/client/react";
import { GET_FEES_FOR_STUDENT } from "@/graphql/fee/queries";

export const useStudentFees = (studentId: number) => {
  const { data, loading, error, refetch } = useQuery(
    GET_FEES_FOR_STUDENT,
    {
      variables: { studentId },
      fetchPolicy: "cache-and-network",
    }
  );

  return {
    fees: data?.feesForStudent || [],
    loading,
    error,
    refetch,
  };
};
