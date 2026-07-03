// hooks/useMyStudent.ts
import { useQuery } from "@apollo/client/react";
import { GET_MY_CHILD } from "@/graphql/student/queries";
import { GET_STUDENT_RESULTS } from "@/graphql/result/queries";
import { GET_FEES_FOR_STUDENT } from "@/graphql/fee/queries";
import { GET_EVENTS } from "@/graphql/event/queries";

export const useMyStudent = () => {
  // 🔹 Step 1: Get child
  const {
    data: childData,
    loading: childLoading,
    error: childError,
  } = useQuery(GET_MY_CHILD);

  const student = childData?.myChild?.[0];
  const studentId = parseInt(2);

  // 🔹 Step 2: Results
  const {
    data: resultData,
    loading: resultLoading,
    error: resultError,
  } = useQuery(GET_STUDENT_RESULTS, {
    variables: { studentId },
    skip: !studentId,
  });

  // 🔹 Step 3: Fees
  const {
    data: feeData,
    loading: feeLoading,
    error: feeError,
  } = useQuery(GET_FEES_FOR_STUDENT, {
    variables: { studentId },
    skip: !studentId,
  });

  // 🔹 Step 4: Events
  const {
    data: eventData,
    loading: eventLoading,
    error: eventError,
  } = useQuery(GET_EVENTS);

  return {
    student,
    studentId,
    resultSets: resultData?.getStudentResults || [],
    fees: feeData?.feesForStudent || [],
    events: eventData?.event || [],
    loading: childLoading || resultLoading || feeLoading,
    error: childError || resultError || feeError,
    // Events have their own loading/error so the tab can handle them independently
    eventLoading,
    eventError,
  };
};
