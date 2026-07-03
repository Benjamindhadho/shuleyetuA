import {
  View,
  StyleSheet,
  ActivityIndicator,
} from "react-native";


export function LoadingState({ text }) {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" />
      <Text style={styles.loadingText}>{text}</Text>
    </View>
  );
}



export const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 10,
    color: "#64748b",
  },
});
