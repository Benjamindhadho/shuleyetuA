import CTHeader from "@/classTeacher/comps/CTHeader";
import { CTResultsTab } from "@/classTeacher/comps/CTResultsTab";
import { useClassTeacher } from "@/classTeacher/hooks/useClassTeacher";
import { ErrorState } from "@/common/comps/ErrorState";
import { LayeredHeader } from "@/common/comps/LayeredHeader";
import { LoadingState } from "@/common/comps/LoadingState";
import { SearchBar } from "@/common/comps/SearchBar";
import { useSearch } from "@/common/hooks/useSearch";
import ExamList from "@/exam/comps/ExamList";
import { Tabs } from "@/parent/comps/Tabs";
import { StudentsList } from "@/schoolAdmin/students/StudentsList";
import { ScrollView, StyleSheet, View } from "react-native"; // 👈 add ScrollView

export default function ClassTeacherScreen() {
  const {
    tab,
    changeTab,
    studentData,
    studentLoading,
    studentError,
    resultsData,
    resultsLoading,
    examData,
    examLoading,
    selectedStudent,
    setSelectedStudent,
  } = useClassTeacher();

  const { searchQuery, setSearchQuery, searchData, searchLoading } =
    useSearch();

  if (studentLoading && tab === "students") {
    return <LoadingState text="Loading students..." />;
  }

  if (studentError) {
    return <ErrorState message={studentError.message} />;
  }

  const studentsToDisplay = searchQuery.trim()
    ? searchData?.searchStudents || []
    : studentData?.myStudents || [];

  return (
    <View style={styles.root}>
      {/* Header */}
      <LayeredHeader label="Class Teacher" title="Dashboard" iconName="teach" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.body}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <CTHeader />

        <Tabs
          activeTab={tab}
          onChange={changeTab}
          tabs={[
            {
              key: "students",
              label: "Students",
              showAdd: true,
              addRoute: "/student/add-student",
            },
            { key: "results", label: "Results", showAdd: false },
            {
              key: "exams",
              label: "Exams",
              showAdd: true,
              addRoute: "/result/create-exam",
            },
          ]}
        />

        {tab === "students" && (
          <SearchBar
            onSearch={setSearchQuery}
            placeholder="Search by name or admission no."
            loading={searchLoading}
            style={styles.search}
          />
        )}

        {tab === "students" && (
          <StudentsList
            students={studentsToDisplay}
            emptyText={
              searchQuery ? "No students found" : "No students available"
            }
          />
        )}

        {tab === "results" &&
          (resultsLoading ? (
            <LoadingState text="Loading results..." />
          ) : (
            <CTResultsTab students={studentData?.myStudents || []} />
          ))}

        {tab === "exams" &&
          (examLoading ? (
            <LoadingState text="Loading exams..." />
          ) : (
            <ExamList exams={examData?.examsClassTeacher || []} />
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  body: {
    padding: 20,
    paddingBottom: 40, // 👈 extra bottom breathing room
  },
  search: {
    marginTop: 10,
    marginBottom: 10,
  },
});
