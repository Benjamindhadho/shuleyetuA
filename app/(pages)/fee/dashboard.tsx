import { View, StyleSheet } from "react-native";

// ─── IMPORT HERO HEADER ─────────────────────────
import { HeroHeader } from "@/common/comps/HeroHeader";

import { useFeeDashboard } from "@/fee/hooks/useFeeDashboard";
import { useSearch } from "@/common/hooks/useSearch";

import { Tabs } from "@/parent/comps/Tabs";
import { LoadingState, ErrorState } from "@/common/comps/PageState";
import { SearchBar } from "@/common/comps/SearchBar";

import { FeeHeader } from "@/fee/comps/FeeHeader";
import { FeeStructureTab } from "@/fee/comps/FeeStructureTab";
import { StudentsList } from "@/schoolAdmin/students/StudentsList";

export default function FeeDashboardScreen() {
  const {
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
  } = useFeeDashboard();

  const {
    searchQuery,
    setSearchQuery,
    searchData,
    searchLoading,
  } = useSearch();

  /* ─── LOADING ───────────────────────────── */
  if (schoolLoading) {
    return <LoadingState text="Loading fee dashboard..." />;
  }

  /* ─── ERROR ─────────────────────────────── */
  const error = schoolError || feeError || studentError;
  if (error) {
    return <ErrorState message={error.message} />;
  }

  const school = schoolData?.mySchool;

  const studentsToDisplay = searchQuery.trim()
    ? searchData?.searchStudents || []
    : studentData?.allStudents || [];

  return (
    <View style={styles.root}>
      {/* ─── HERO HEADER ─── */}
      <HeroHeader 
        label="Finance" 
        title="Fee Dashboard" 
        iconName="cash-multiple" 
      />

      {/* ─── SCROLLABLE/PADDED BODY ─── */}
      <View style={styles.body}>
        {/* HEADER */}
        <FeeHeader school={school} />

        {/* TABS */}
        <Tabs
          activeTab={tab}
          onChange={changeTab}
          tabs={[
            {
              key: "fees",
              label: "Fee Structures",
            },
            {
              key: "students",
              label: "Student Fees",
            },
          ]}
        />

        {/* SEARCH */}
        {tab === "students" && (
          <SearchBar
            placeholder="Search students..."
            onSearch={setSearchQuery}
            loading={searchLoading}
            style={styles.search}
          />
        )}

        {/* CONTENT */}
        <View style={styles.content}>
          {/* FEES */}
          {tab === "fees" && (
            feeLoading ? (
              <LoadingState text="Loading fee structures..." />
            ) : (
              <FeeStructureTab data={feeData?.feeStructures || []} />
            )
          )}

          {/* STUDENTS */}
          {tab === "students" && (
            studentLoading ? (
              <LoadingState text="Loading students..." />
            ) : (
              <StudentsList
                students={studentsToDisplay}
                routePath="/fee/student/[id]"
              />
            )
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  body: {
    flex: 1,
    padding: 20,
  },
  content: {
    flex: 1,
  },
  search: {
    marginTop: 10,
    marginBottom: 10,
  },
});
