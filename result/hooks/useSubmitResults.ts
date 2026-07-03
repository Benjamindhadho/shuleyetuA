import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useSnackbar } from "@/common/providers/SnackbarProvider";

const SUBMIT_RESULTS = gql`
  mutation SubmitResults($data: SubjectResultBulkInput!) {
    submitSubjectResults(data: $data) {
      id
      score
      rubric
    }
  }
`;

export const useSubmitResults = () => {
  const { showSnackbar } = useSnackbar();

  const [mutate, { loading, error }] = useMutation(SUBMIT_RESULTS, {
    onCompleted: () => {
      showSnackbar("Results submitted successfully", {
        type: "success",
      });
    },
    onError: (err) => {
      showSnackbar(err.message, {
        type: "error",
      });
    },
    onMutate: () => {
      showSnackbar("Submitting results...", {
        type: "info",
      });
    },
  });

  const submit = async ({
    assignmentId,
    score,
    term,
    academicYear,
  }: {
    assignmentId: number;
    scores: { student_id: number; score: number }[];
    term: string;
    academicYear: string;
  }) => {
    return mutate({
      variables: {
        data: {
          assignmentId,
          term,
          academicYear,
          score
        },
      },
    });
  };

  return { submit, loading, error };
};
