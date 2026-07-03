import {
  View,
  StyleSheet,
} from "react-native";


export function Card({ children }) {
  return <View style={styles.card}>{children}</View>;
}



const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#eef2f6",
  },
});
