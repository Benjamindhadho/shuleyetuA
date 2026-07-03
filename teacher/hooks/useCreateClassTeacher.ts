// hooks/useCreateClassTeacher.js
import { useMutation } from "@apollo/client/react";
import { Alert } from "react-native";
import { CREATE_CLASS_TEACHER } from "@/graphql/teacher/mutations";

export function useCreateClassTeacher({ onSuccess } = {}) {
  const [mutate, { loading }] = useMutation(CREATE_CLASS_TEACHER, {
    onCompleted: () => {
      onSuccess?.();
    },
    onError: (err) => {
      const message =
        err.graphQLErrors?.[0]?.message ||
        err.message ||
        "Something went wrong";

      Alert.alert("Error", message);
    },
  });

  const createClassTeacher = (data) => {
    mutate({ variables: { data } });
  };

  return {
    createClassTeacher,
    loading,
  };
}
