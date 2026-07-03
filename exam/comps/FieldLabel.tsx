import { Text } from "react-native-paper";
import { styles } from "../styles";

export default function FieldLabel({
  label,
  required,
}: {
  label: string;
  required?: boolean;
}) {
  return (
    <Text style={styles.fieldLabel}>
      {label}
      {required && <Text style={styles.fieldLabelRequired}> *</Text>}
    </Text>
  );
}
