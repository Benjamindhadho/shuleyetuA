import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";


export function TabButton({ label, active, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.tab, active && styles.activeTab]}
    >
      <Text style={active ? styles.activeText : styles.tabText}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}



const styles = StyleSheet.create({
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  activeTab: {
    backgroundColor: "#1d4ed8",
  },

  tabText: {
    color: "#374151",
    fontWeight: "600",
  },

  activeText: {
    color: "#fff",
    fontWeight: "700",
  },
});
