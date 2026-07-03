import { View, TouchableOpacity } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import FieldLabel from "./FieldLabel";
import { styles } from "../styles";
import { COLORS } from "@/constants/constants";

export default function SelectorRow({
  label,
  placeholder,
  value,
  icon,
  color,
  onPress,
  required,
}: any) {
  return (
    <View style={styles.fieldGroup}>
      <FieldLabel label={label} required={required} />
      <TouchableOpacity
        style={[styles.selector, value && styles.selectorFilled]}
        onPress={onPress}
      >
        <View style={styles.selectorLeft}>
          {icon && color && (
            <View style={[styles.selectorIcon, { backgroundColor: `${color}18` }]}>
              <MaterialCommunityIcons name={icon} size={16} color={color} />
            </View>
          )}
          <Text style={value ? styles.selectorValue : styles.selectorPlaceholder}>
            {value || placeholder}
          </Text>
        </View>
        <MaterialCommunityIcons
          name="chevron-down"
          size={20}
          color={value ? COLORS.primary : COLORS.textMuted}
        />
      </TouchableOpacity>
    </View>
  );
}
