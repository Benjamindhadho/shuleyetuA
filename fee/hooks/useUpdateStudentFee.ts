import { useMutation } from "@apollo/client/react";
import { UPDATE_STUDENT_FEE } from "@/graphql/fee/mutations";
import { useSnackbar } from "@/common/providers/SnackbarProvider";
import { GET_FEES_FOR_STUDENT } from "@/graphql/fee/queries";

export const useUpdateStudentFee = (studentId: number) => {
  const { showSnackbar } = useSnackbar();

  const [mutate, { loading }] = useMutation(UPDATE_STUDENT_FEE, {
    onCompleted: () => {
      showSnackbar("Fees updated successfully", {
        type: "success",
      });
    },

    onError: (err) => {
      showSnackbar(err.message, {
        type: "error",
      });
    },

    // 🔥 cache sync (prevents refetch)
    refetchQueries: [
      {
        query: GET_FEES_FOR_STUDENT,
        variables: { studentId },
      },
    ],
  });

  const updateFees = (payload: any) => {
    return mutate({
      variables: {
        data: payload,
      },
    });
  };

  return {
    updateFees,
    loading,
  };
};
