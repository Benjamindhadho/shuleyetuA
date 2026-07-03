import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const CREATE_GRADE = gql`
  mutation CreateGrade($input: GradeInput!) {
    createGrade(input: $input) {
      id
      name
    }
  }
`;

export function useAddGrade() {
  const [mutate, { loading, error }] = useMutation(CREATE_GRADE);

  const addGrade = async (input) => {
    await mutate({
      variables: { input },

      update(cache, { data }) {
        cache.modify({
          fields: {
            grades(existing = []) {
              return [...existing, data.createGrade];
            },
          },
        });
      },
    });
  };

  return { addGrade, loading, error };
}
