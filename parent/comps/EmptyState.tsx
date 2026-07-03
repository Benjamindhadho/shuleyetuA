import { StyleSheet, Text } from "react-native";


export function EmptyState({ text }) {
  return <Text style={styles.emptyText}>{text}</Text>;
}


const styles = StyleSheet.create({
  emptyText: {
    color: "#64748b",
    textAlign: "center",
    marginTop: 20,
  },
});
