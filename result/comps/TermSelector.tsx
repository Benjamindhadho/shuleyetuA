import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const TERMS = [
  { key: "TERM1", label: "Term 1" },
  { key: "TERM2", label: "Term 2" },
  { key: "TERM3", label: "Term 3" },
];

export function TermSelector({ value, onChange }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Term:</Text>

      <View style={styles.row}>
        {TERMS.map((term) => (
          <TouchableOpacity
            key={term.key}
            onPress={() => onChange(term.key)}
            style={[
              styles.button,
              value === term.key && styles.activeButton,
            ]}
          >
            <Text
              style={[
                styles.text,
                value === term.key && styles.activeText,
              ]}
            >
              {term.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 6,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    gap: 8,
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db",
  },
  activeButton: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  text: {
    color: "#374151",
  },
  activeText: {
    color: "#fff",
    fontWeight: "600",
  },
});
