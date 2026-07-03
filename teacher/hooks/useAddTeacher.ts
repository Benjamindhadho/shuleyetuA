import { useMutation } from "@apollo/client/react";
import { Alert } from "react-native";
import { CREATE_TEACHER } from "@/graphql/teacher/mutations";

export function useAddTeacher({ onSuccess } = {}) {
  const [mutate, { loading }] = useMutation(CREATE_TEACHER, {
    onCompleted: () => {
      onSuccess?.();
    },

    onError: (err) => {
      // 🔥 GraphQL error parsing
      const message =
        err.graphQLErrors?.[0]?.message ||
        err.message ||
        "Something went wrong";

      Alert.alert("Error", message);
    },
  });

  const addTeacher = (data) => {
    mutate({
      variables: { data },
    });
  };

  return {
    addTeacher,
    loading,
  };
}
