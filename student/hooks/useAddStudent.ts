import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { Alert } from "react-native";
import { useSnackbar } from "@/common/providers/SnackbarProvider";

export const CREATE_STUDENT = gql`
  mutation CreateStudent($data: StudentInput!) {
    createStudent(data: $data) {
      id
    }
  }
`;

export function useAddStudent({ onSuccess } = {}) {
  const [mutate, { loading }] = useMutation(CREATE_STUDENT, {
    onCompleted: () => {
      showSnackbar("Student created successfully", {
        type: "success",
      });
    },
    onError: (err) => {
      showSnackbar(err.message, {
        type: "error",
      });
    },
  });

  const addStudent = (data) => {
    mutate({
      variables: { data },
    });
  };

  return {
    addStudent,
    loading,
  };
}
