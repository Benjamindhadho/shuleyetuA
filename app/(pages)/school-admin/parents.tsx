import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useLazyQuery } from "@apollo/client/react";
import { GET_PARENTS } from "@/graphql/parent/queries";

export default function ParentsScreen() {
  const [schoolId, setSchoolId] = useState("");

  const [fetchParents, { loading, data, error }] = useLazyQuery(GET_PARENTS, {
    onError: (err) => Alert.alert("Error", err.message),
  });

  const handleFetch = () => {
    if (!schoolId) {
      Alert.alert("Validation", "Please enter School ID");
      return;
    }
    fetchParents({ variables: { schoolId: parseInt(schoolId) } });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Get Parents by School</Text>

      <Text>School ID:</Text>
      <TextInput
        placeholder="Enter School ID"
        value={schoolId}
        onChangeText={setSchoolId}
        keyboardType="numeric"
        style={styles.input}
      />

      <Button title="Fetch Parents" onPress={handleFetch} />

      {loading && <ActivityIndicator size="large" style={{ marginTop: 10 }} />}

      {data && data.getParents && (
        <FlatList
          style={{ marginTop: 20 }}
          data={data.getParents}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.phone}>{item.phone}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 6,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  name: { fontSize: 18, fontWeight: "bold" },
  phone: { fontSize: 16, color: "#555" },
});
