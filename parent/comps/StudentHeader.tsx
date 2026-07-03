import { View, Text, StyleSheet } from "react-native";

const Card = ({ children }) => (
  <View style={styles.card}>{children}</View>
);

const Row = ({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value || "—"}</Text>
  </View>
);

export function StudentHeader({ student }) {
  if (!student) return null;

  return (
    <Card>
      <Text style={styles.title}>
        {student?.firstName} {student?.lastName} {student?.surname}
      </Text>

      <Text style={styles.sectionTitle}>
        {student?.school?.name}
      </Text>

      <View style={styles.divider} />

      <View style={styles.detailsContainer}>
        <Row label="Address" value={student?.school?.address} />
        <Row label="Phone" value={student?.school?.phone} />
        <Row label="Admission No" value={student?.admissionNumber} />
        <Row label="Grade" value={student?.grade?.name} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2563eb',
    marginBottom: 16,
  },
  
  divider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginBottom: 16,
  },
  
  detailsContainer: {
    gap: 12,
  },
  
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  label: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  
  value: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: '500',
  },
});
