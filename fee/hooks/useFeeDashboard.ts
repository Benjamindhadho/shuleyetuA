import { useState } from "react";
import { useQuery, useLazyQuery } from "@apollo/client/react";

import {
  GET_SCHOOL,
  GET_STUDENTS,
  GET_FEE_STRUCTURES,
} from "@/graphql/fee/queries";

export function useFeeDashboard() {
  const [tab, setTab] = useState<"fees" | "students">("fees");

  /* ─── School ───────────────────────────── */
  const {
    data: schoolData,
    loading: schoolLoading,
    error: schoolError,
    refetch: refetchSchool,
  } = useQuery(GET_SCHOOL);

  /* ─── Fee Structures (lazy) ─────────────── */
  const [loadFees, { data: feeData, loading: feeLoading, error: feeError }] =
    useLazyQuery(GET_FEE_STRUCTURES);

  /* ─── Students (lazy) ───────────────────── */
  const [
    loadStudents,
    {
      data: studentData,
      loading: studentLoading,
      error: studentError,
    },
  ] = useLazyQuery(GET_STUDENTS);

  /* ─── TAB SWITCH ───────────────────────── */
  const changeTab = (next: "fees" | "students") => {
    setTab(next);

    if (next === "fees") {
      loadFees();
    }

    if (next === "students") {
      loadStudents();
    }
  };

  return {
    tab,
    changeTab,

    schoolData,
    schoolLoading,
    schoolError,

    feeData,
    feeLoading,
    feeError,

    studentData,
    studentLoading,
    studentError,

    refetchSchool,
  };
}
