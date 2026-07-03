import { useState, useEffect } from "react";
import { useLazyQuery } from "@apollo/client/react";
import { SEARCH_STUDENTS } from "@/graphql/student/queries";

export function useSearch() {
  const [searchQuery, setSearchQuery] = useState("");

  const [runSearch, { data, loading, error }] = useLazyQuery(
    SEARCH_STUDENTS,
    {
      fetchPolicy: "no-cache", // avoids stale results during debugging
    }
  );

  // 🔍 Log query input
  useEffect(() => {
    console.log("🔎 searchQuery:", searchQuery);

    if (searchQuery.trim()) {
      console.log("🚀 Running search with:", searchQuery);

      runSearch({
        variables: { query: searchQuery },
      });
    } else {
      console.log("⛔ Empty search, skipping query");
    }
  }, [searchQuery]);

  // 🔍 Log response
  useEffect(() => {
    if (loading) {
      console.log("⏳ Searching...");
    }

    if (data) {
      console.log("✅ Search results:", data);
      console.log("📦 Students:", data?.searchStudents);
    }

    if (error) {
      console.error("❌ Search error:", error);
    }
  }, [data, loading, error]);

  return {
    searchQuery,
    setSearchQuery,
    searchData: data,
    searchLoading: loading,
  };
}
