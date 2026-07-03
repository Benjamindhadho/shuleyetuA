import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

export function LoadingState({ text }) {
  return (
    <View style={styles.container1}>
      <View style={styles.spinnerContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
      <Text style={styles.loadingText}>{text}</Text>
    </View>
  );
}



export function ErrorState({ message }) {
  return (
    <View style={styles.container2}>
      <View style={styles.iconWrapper}>
        <Feather name="alert-circle" size={32} color="#dc2626" />
      </View>
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}



export function EmptyState({ text }) {
  return (
    <View style={styles.container3}>
      <View style={styles.iconWrapper}>
        <Feather name="inbox" size={32} color="#9ca3af" />
      </View>
      <Text style={styles.emptyText}>{text}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    paddingHorizontal: 24,
  },
  
  spinnerContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  loadingText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#6b7280',
    letterSpacing: 0.3,
  },
    container2: {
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

  container3: {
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
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  
  emptyText: {
    fontSize: 15,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
});
