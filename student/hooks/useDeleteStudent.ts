import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { useSnackbar } from "@/common/providers/SnackbarProvider";

const DELETE_STUDENT = gql`
  mutation DeleteStudent($id: ID!) {
    deleteStudent(data: { id: $id }) {
      __typename
      ... on StudentType {
        id
      }
      ... on OperationInfo {
        messages {
          message
        }
      }
    }
  }
`;

export function useDeleteStudent({ onSuccess } = {}) {
  const { showSnackbar } = useSnackbar();

  const [mutate, { loading }] = useMutation(DELETE_STUDENT, {
    update: (cache, { data }) => {
      const response = data?.deleteStudent;

      if (response?.__typename === "StudentType") {
        cache.evict({
          id: cache.identify({
            __typename: "StudentType",
            id: response.id,
          }),
        });

        cache.gc();
      }
    },

    onCompleted: (data) => {
      const response = data?.deleteStudent;

      if (response?.__typename === "StudentType") {
        showSnackbar("Student deleted successfully", {
          type: "success",
        });

        onSuccess?.();
      } else if (response?.__typename === "OperationInfo") {
        const message =
          response.messages?.map((m) => m.message).join("\n") ||
          "Operation failed";

        showSnackbar(message, {
          type: "error",
        });
      }
    },

    onError: (err) => {
      showSnackbar(err.message, {
        type: "error",
      });
    },
  });

  const deleteStudent = (id: string) => {
    mutate({ variables: { id } });
  };

  return {
    deleteStudent,
    loading,
  };
}
