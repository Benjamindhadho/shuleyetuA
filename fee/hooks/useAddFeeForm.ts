// fee/hooks/useAddFeeForm.ts
import { useMutation, useQuery } from "@apollo/client/react";
import { useState } from "react";
import { Alert } from "react-native";

import { CREATE_STUDENT_FEES_BULK } from "@/graphql/fee/mutations";
import { GET_FEE_STRUCTURES } from "@/graphql/fee/queries";
import { GRADES_QUERY } from "@/graphql/grade/queries";

export function useAddFeeForm() {
  const [selectedGrade, setSelectedGrade] = useState<any>(null);
  const [selectedFeeStructure, setSelectedFeeStructure] = useState<any>(null);

  const [gradeQuery, setGradeQuery] = useState("");
  const [feeQuery, setFeeQuery] = useState("");

  const [showGradeDropdown, setShowGradeDropdown] = useState(false);
  const [showFeeDropdown, setShowFeeDropdown] = useState(false);

  // ── Data fetching ─────────────────────────
  const { data: gradeData, loading: gradeLoading } = useQuery(GRADES_QUERY);
  const { data: feeData, loading: feeLoading } = useQuery(GET_FEE_STRUCTURES);

  // ── Filtered lists based on search query ──
  const grades: any[] = (gradeData?.grades ?? []).filter((g: any) =>
    g.name.toLowerCase().includes(gradeQuery.toLowerCase()),
  );

  const feeStructures: any[] = (feeData?.feeStructures ?? []).filter((f: any) =>
    f.name.toLowerCase().includes(feeQuery.toLowerCase()),
  );

  // ── Mutation ──────────────────────────────
  const [createBulk, { loading: submitting }] = useMutation(
    CREATE_STUDENT_FEES_BULK,
    {
      onCompleted: (res) => {
        const count = res.createStudentFeesBulk?.length ?? 0;
        Alert.alert(
          "Fees Created",
          `Successfully assigned fees to ${count} student${count !== 1 ? "s" : ""} in ${selectedGrade?.name}.`,
        );
        setSelectedGrade(null);
        setSelectedFeeStructure(null);
        setGradeQuery("");
        setFeeQuery("");
      },
      onError: (err) => {
        Alert.alert("Error", err.message);
      },
    },
  );

  // ── Actions ───────────────────────────────
  const handleGradeSearch = (query: string) => {
    setGradeQuery(query);
    setShowGradeDropdown(true);
  };

  const selectGrade = (grade: any) => {
    setSelectedGrade(grade);
    setGradeQuery("");
    setShowGradeDropdown(false);
  };

  const clearGrade = () => {
    setSelectedGrade(null);
    setGradeQuery("");
  };

  const handleFeeSearch = (query: string) => {
    setFeeQuery(query);
    setShowFeeDropdown(true);
  };

  const selectFeeStructure = (fee: any) => {
    setSelectedFeeStructure(fee);
    setFeeQuery("");
    setShowFeeDropdown(false);
  };

  const clearFeeStructure = () => {
    setSelectedFeeStructure(null);
    setFeeQuery("");
  };

  const handleSubmit = () => {
    if (!selectedGrade || !selectedFeeStructure) {
      Alert.alert(
        "Validation",
        "Please select both a grade and a fee structure.",
      );
      return;
    }

    createBulk({
      variables: {
        data: {
          gradeId: selectedGrade.id,
          feeStructureId: selectedFeeStructure.id,
        },
      },
    });
  };

  return {
    // Grade
    selectedGrade,
    gradeQuery,
    grades,
    gradeLoading,
    showGradeDropdown,
    setShowGradeDropdown,
    handleGradeSearch,
    selectGrade,
    clearGrade,
    // Fee structure
    selectedFeeStructure,
    feeQuery,
    feeStructures,
    feeLoading,
    showFeeDropdown,
    setShowFeeDropdown,
    handleFeeSearch,
    selectFeeStructure,
    clearFeeStructure,
    // Form
    submitting,
    handleSubmit,
  };
}
