import { useLazyQuery } from "@apollo/client/react";
import { SEARCH_SCHOOLS } from "@/graphql/search/queries";

export const useSchoolSearch = () => {
  const [searchSchools, { data, loading, error }] = useLazyQuery(
    SEARCH_SCHOOLS,
    {
      fetchPolicy: "network-only",
    }
  );

  const handleSearch = (search: string) => {
    if (!search.trim()) return;
    searchSchools({
      variables: { search },
    });
  };

  return {
    schools: data?.schools || [],
    loading,
    error,
    handleSearch,
  };
};
