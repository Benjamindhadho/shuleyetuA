import { useState } from "react";
import { gql } from "@apollo/client";
import { useQuery, useLazyQuery } from "@apollo/client/react";

/* ───────── Queries ───────── */

const GET_MY_STUDENTS = gql`
  query {
    myStudents {
      id
      firstName
      surname
      lastName
      admissionNumber
    }
  }
`;

const GET_RESULTS = gql`
  query GetStudentResults($studentId: Int!) {
    getStudentResults(studentId: $studentId) {
      id
      academicYear
      term
      results {
        id
        rubric
        score
        subject {
          id
          name
        }
      }
    }
  }
`;

const GET_EXAMS = gql`
  query GetExams {
    examsClassTeacher {
      id
      academicYear
      term
      title
      examType
      createdAt
    }
  }
`;

/* ───────── Hook ───────── */

export const useClassTeacher = () => {
  const [tab, setTab] = useState<
    "students" | "results" | "exams"
  >("students");

  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  /* Students */
  const {
    data: studentData,
    loading: studentLoading,
    error: studentError,
    refetch,
  } = useQuery(GET_MY_STUDENTS);

  /* Results */
  const [loadResults, { data: resultsData, loading: resultsLoading }] =
    useLazyQuery(GET_RESULTS);

  /* Exams */
  const [loadExams, { data: examData, loading: examLoading }] =
    useLazyQuery(GET_EXAMS);

  const changeTab = (
    next: "students" | "results" | "exams"
  ) => {
    setTab(next);

    if (next === "results" && selectedStudent) {
      loadResults({
        variables: { studentId: Number(selectedStudent.id) },
      });
    }

    if (next === "exams") {
      loadExams();
    }
  };

  const selectStudent = (student: any) => {
    setSelectedStudent(student);

    loadResults({
      variables: { studentId: Number(student.id) },
    });

    setTab("results");
  };

  return {
    tab,
    changeTab,

    /* students */
    studentData,
    studentLoading,
    studentError,

    /* selected student */
    selectedStudent,
    setSelectedStudent: selectStudent,

    /* results */
    resultsData,
    resultsLoading,

    /* exams */
    examData,
    examLoading,

    /* misc */
    refetch,
  };
};
