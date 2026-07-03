import { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet, Alert } from "react-native";
import { useMutation } from "@apollo/client/react";
import { CREATE_SCHOOL } from "@/graphql/school/mutations";

export default function AddSchool() {
  const [form, setForm] = useState({
    name: "",
    knecCode: "",
    address: "",
    email: "",
    phone: "",
  });

  const [createSchool, { loading, error }] = useMutation(CREATE_SCHOOL, {
    onCompleted: (data) => {
      Alert.alert("Success", "School created successfully");
      console.log(data);
    },
    onError: (err) => {
      console.error(err);
    },
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.knecCode) {
      Alert.alert("Validation", "Name and KNEC Code are required");
      return;
    }

    createSchool({
      variables: {
        data: form,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add School</Text>

      <TextInput
        placeholder="Name"
        value={form.name}
        onChangeText={(text) => handleChange("name", text)}
        style={styles.input}
      />

      <TextInput
        placeholder="KNEC Code"
        value={form.knecCode}
        onChangeText={(text) => handleChange("knecCode", text)}
        style={styles.input}
      />

      <TextInput
        placeholder="Address"
        value={form.address}
        onChangeText={(text) => handleChange("address", text)}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={form.email}
        onChangeText={(text) => handleChange("email", text)}
        style={styles.input}
      />

      <TextInput
        placeholder="Phone"
        value={form.phone}
        onChangeText={(text) => handleChange("phone", text)}
        style={styles.input}
      />

      {error && <Text style={styles.error}>Error: {error.message}</Text>}

      <Button
        title={loading ? "Creating..." : "Create School"}
        onPress={handleSubmit}
        disabled={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
  },
  error: {
    color: "red",
    marginBottom: 10,
  },
});
