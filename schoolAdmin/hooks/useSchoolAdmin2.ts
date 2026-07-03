import { useState } from "react";
import { useQuery, useLazyQuery } from "@apollo/client/react";
import {
  GET_MY_SCHOOL_ADMIN,
  GET_TEACHERS,
  GET_STUDENTS,
} from "@/graphql/school-admin/queries";
import {   GRADES_QUERY } from "@/graphql/grade/queries";

import { useGrades } from "@/grades/hooks/useGrades";

export function useSchoolAdmin() {
  const [tab, setTab] = useState<"info" | "teachers" | "students">("info");

  /* School Admin Info */
  const {
    data: adminData,
    loading: adminLoading,
    error: adminError,
    refetch,
  } = useQuery(GET_MY_SCHOOL_ADMIN);

  /* Teachers */
  const [loadTeachers, { data: teacherData, loading: teacherLoading }] =
    useLazyQuery(GET_TEACHERS);

  /* Students */
  const [loadStudents, { data: studentData, loading: studentLoading }] =
    useLazyQuery(GET_STUDENTS);

  const [loadGrades, { data: gradeData, loading: gradeLoading }] = 
    useLazyQuery(GRADES_QUERY);

  /*const gradesQuery = useGrades();*/

  const changeTab = (next: "teachers" | "students" | "grades") => {
    setTab(next);

    if (next === "teachers") loadTeachers();
    if (next === "students") loadStudents();
    if (next === "grades") loadGrades();
  };

  return {
    tab,
    changeTab,

    adminData,
    adminLoading,
    adminError,

    teacherData,
    teacherLoading,

    studentData,
    studentLoading,

    gradeData,
    gradeLoading,

    refetch,
  };
}
