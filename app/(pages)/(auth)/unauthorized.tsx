import { View, StyleSheet } from "react-native";
import { Text, Button, Card } from "react-native-paper";
import { router } from "expo-router";

export default function UnauthorizedScreen() {
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium" style={styles.title}>
            Access Denied
          </Text>

          <Text style={styles.message}>
            You do not have permission to access this page.
          </Text>

          <Text style={styles.subtext}>
            Please contact your school administrator if you believe this is a mistake.
          </Text>

          <Button
            mode="contained"
            style={styles.button}
            onPress={() => router.replace("/")}
          >
            Go Home
          </Button>

          <Button
            mode="text"
            onPress={() => router.back()}
          >
            Go Back
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  card: {
    padding: 10,
    borderRadius: 12,
  },
  title: {
    textAlign: "center",
    marginBottom: 10,
    fontWeight: "700",
    color: "#dc2626",
  },
  message: {
    textAlign: "center",
    marginBottom: 8,
    fontSize: 15,
  },
  subtext: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: 13,
    marginBottom: 20,
  },
  button: {
    marginBottom: 10,
  },
});
