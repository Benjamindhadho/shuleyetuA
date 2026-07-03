// schoolAdmin/hooks/useSchoolAdmin.ts
import { GET_EVENTS } from "@/graphql/event/queries";
import { GRADES_QUERY } from "@/graphql/grade/queries";
import {
  GET_MY_SCHOOL_ADMIN,
  GET_STUDENTS,
  GET_TEACHERS,
} from "@/graphql/school-admin/queries";
import { useLazyQuery, useQuery } from "@apollo/client/react";
import { useState } from "react";

type Tab = "students" | "teachers" | "grades" | "events";

export function useSchoolAdmin() {
  const [tab, setTab] = useState<Tab>("students");

  // ── School admin info (always loaded) ────────
  const {
    data: adminData,
    loading: adminLoading,
    error,
    refetch,
  } = useQuery(GET_MY_SCHOOL_ADMIN);

  // ── Lazy tab queries ──────────────────────────
  const [loadTeachers, { data: teacherData, loading: teacherLoading }] =
    useLazyQuery(GET_TEACHERS);

  const [loadStudents, { data: studentData, loading: studentLoading }] =
    useLazyQuery(GET_STUDENTS);

  const [loadGrades, { data: gradeData, loading: gradeLoading }] =
    useLazyQuery(GRADES_QUERY);

  // ── Events (always loaded alongside admin) ────
  const {
    data: eventData,
    loading: eventLoading,
    error: eventError,
  } = useQuery(GET_EVENTS);

  // ── Tab switcher ──────────────────────────────
  const changeTab = (next: Tab) => {
    setTab(next);
    if (next === "teachers") loadTeachers();
    if (next === "students") loadStudents();
    if (next === "grades") loadGrades();
  };

  return {
    tab,
    changeTab,
    // Admin
    adminData,
    adminLoading,
    error,
    refetch,
    // Teachers
    teacherData,
    teacherLoading,
    // Students
    studentData,
    studentLoading,
    // Grades
    gradeData,
    gradeLoading,
    // Events
    events: eventData?.event || [],
    eventLoading,
    eventError,
  };
}
