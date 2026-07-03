import { useMutation } from "@apollo/client";
import { CREATE_SUBJECT } from "@/graphql/subject/mutations";
import { useSnackbar } from "@/common/providers/SnackbarProvider";

export const useCreateSubject = () => {
  const { showSnackbar } = useSnackbar();

  const [mutate, { loading }] = useMutation(CREATE_SUBJECT, {
    onCompleted: () => {
      showSnackbar("Subject created successfully", {
        type: "success",
      });
    },
    onError: (err) => {
      showSnackbar(err.message, {
        type: "error",
      });
    },
  });

  const createSubject = async (name: string) => {
    if (!name.trim()) {
      showSnackbar("Subject name is required", {
        type: "warning",
      });
      return;
    }

    return mutate({
      variables: {
        input: { name },
      },
    });
  };

  return { createSubject, loading };
};
