import { useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { LoadingState } from "@/common/comps/LoadingState";
import { ErrorState } from "@/common/comps/ErrorState";
import { StudentHeader } from "@/parent/comps/StudentHeader";
import { Tabs } from "@/parent/comps/Tabs";
import { ResultsTab } from "@/parent/comps/ResultsTab";
import { FeesTab } from "@/parent/comps/FeesTab";
import { EventsTab } from "@/event/comps/EventsTab";   // 👈 added
import { useMyStudent } from "@/parent/hooks/useMyStudent";
import { LayeredHeader } from "@/common/comps/LayeredHeader";

export default function MyChildScreen() {
  const [tab, setTab] = useState<"results" | "fees" | "events">("results");

  const {
    student,
    studentId,
    fees,
    resultSets,
    events,
    loading,
    error,
    eventLoading,
    eventError,
  } = useMyStudent();

  if (loading) {
    return <LoadingState text="Loading student data..." variant="fullscreen" />;
  }

  if (error) {
    return <ErrorState message={error.message} />;
  }

  return (
    <View style={styles.container}>
      <LayeredHeader
        label="Parent"
        title="My Child"
        iconName="account-child"
      />

      <Tabs
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: "results", label: "Results" },
          { key: "fees", label: "Fees" },
          { key: "events", label: "Events" },   // 👈 added
        ]}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <StudentHeader student={student} />

        {tab === "results" && <ResultsTab studentId={parseInt(3)} />}

        {tab === "fees" && (
          <FeesTab fee={fees} />
        )}

        {tab === "events" && (
          <EventsTab
            events={events}
            loading={eventLoading}
            error={eventError}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
});
