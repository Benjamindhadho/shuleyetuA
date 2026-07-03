import { View, FlatList, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Card, Text, ActivityIndicator, Button } from "react-native-paper";
import { formatDateTime } from "@/common/utils/formatDateTime";
import { FeeCard } from "@/fee/comps/StudentFee";

import { useStudentFees } from "@/fee/hooks/useStudentFees";

export default function StudentFeeDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const studentId = Number(id);

  const { fees, loading, error } = useStudentFees(studentId);

  if (loading) return <ActivityIndicator style={styles.center} />;

  if (error) {
    return <Text style={styles.center}>Failed to load fees</Text>;
  }

  if (!fees.length) {
    return (
      <Text style={styles.center}>
        No fee records found for this student
      </Text>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text variant="headlineSmall" style={styles.screenTitle}>
        My Fees
      </Text>
      <Text variant="bodyMedium" style={styles.screenSubtitle}>
        {fees.length} record{fees.length !== 1 ? "s" : ""} found
      </Text>

      {fees.map((fee) => (
        <FeeCard key={fee.id} fee={fee} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  screenTitle: {
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 2,
  },
  screenSubtitle: {
    color: "#64748b",
    marginBottom: 16,
  },
});
