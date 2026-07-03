import { useState, useEffect } from "react";
import { useLazyQuery } from "@apollo/client/react";
import { SEARCH_STUDENTS } from "@/graphql/student/queries";

export function useSearch() {
  const [searchQuery, setSearchQuery] = useState("");

  const [runSearch, { data, loading }] = useLazyQuery(SEARCH_STUDENTS);

  useEffect(() => {
    if (searchQuery.trim()) {
      runSearch({
        variables: { query: searchQuery },
      });
    }
  }, [searchQuery]);

  return {
    searchQuery,
    setSearchQuery,
    searchData: data,
    searchLoading: loading,
  };
}
