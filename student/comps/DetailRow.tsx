import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

type Props = {
  icon: React.ComponentProps<typeof Feather>["name"];
  label: string;
  value?: string;
};

export function DetailRow({ icon, label, value }: Props) {
  return (
    <View style={styles.row}>
      <Feather name={icon} size={16} color="#6b7280" />
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  label: { marginLeft: 8, color: "#6b7280", flex: 1 },
  value: { fontWeight: "500" },
});
