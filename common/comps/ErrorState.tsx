import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

export function ErrorState({ message }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <Feather name="alert-circle" size={32} color="#dc2626" />
      </View>
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    paddingHorizontal: 24,
  },
  
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fef2f2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  errorText: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
});
