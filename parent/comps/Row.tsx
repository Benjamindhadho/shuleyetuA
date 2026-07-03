import {
  View,
  StyleSheet,
  Text,
} from "react-native";

export function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || "—"}</Text>
    </View>
  );
}

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },

  label: {
    color: "#64748b",
  },

  value: {
    fontWeight: "600",
    color: "#0f172a",
  },
});
