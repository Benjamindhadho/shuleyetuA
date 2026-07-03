import { View, Text, StyleSheet } from "react-native";

export function ResultEntryHeader({ student, gradeName }) {
  if (!student) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Results</Text>

      <View style={styles.metaRow}>
        <Text style={styles.label}>Student:</Text>
        <Text style={styles.value}>
          {student.firstName} {student.lastName}
        </Text>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.label}>Admission:</Text>
        <Text style={styles.value}>{student.admissionNumber}</Text>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.label}>Grade:</Text>
        <Text style={styles.value}>{gradeName || "—"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: "#f9fafb",
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: "row",
    marginBottom: 4,
  },
  label: {
    fontWeight: "600",
    width: 90,
    color: "#6b7280",
  },
  value: {
    color: "#111827",
  },
});
