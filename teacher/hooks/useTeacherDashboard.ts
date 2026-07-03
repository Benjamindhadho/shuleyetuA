import { useState } from "react";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const ME_TEACHER = gql`
  query MeTeacher {
    meTeacher {
      id
      name
      tscNumber
      assignments {
        id
        subject {
          id
          name
        }
        grade {
          id
          name
        }
      }
    }
  }
`;

type Assignment = {
  id: number;
  subject: { id: number; name: string };
  grade: { id: number; name: string };
};

type Tab = "results";

export const useTeacherDashboard = () => {
  const [tab, setTab] = useState<Tab>("results");

  const { data, loading, error, refetch } = useQuery(ME_TEACHER);

  const teacher = data?.meTeacher;

  const groupedAssignments = teacher?.assignments?.reduce(
    (acc: Record<string, Assignment[]>, curr: Assignment) => {
      const gradeName = curr.grade.name;
      if (!acc[gradeName]) {
        acc[gradeName] = [];
      }
      acc[gradeName].push(curr);
      return acc;
    },
    {}
  );

  const changeTab = (key: string) => setTab(key as Tab);

  return {
    tab,
    changeTab,
    teacher,
    teacherLoading: loading,
    groupedAssignments,
    error,
    refetch,
  };
};
