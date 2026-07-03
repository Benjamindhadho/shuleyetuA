import {
  View,
  Text,
  StyleSheet,
} from "react-native";




export function SubjectItem({ res }) {
  return (
    <View style={styles.subjectItem}>
      <Text style={styles.subjectName}>{res.subject.name}</Text>
      <Text style={styles.subjectMeta}>Score: {res.score}</Text>
      <Text style={styles.subjectMeta}>Rubric: {res.rubric}</Text>
    </View>
  );
}



const styles = StyleSheet.create({
  subjectItem: {
    padding: 10,
    backgroundColor: "#f8fafc",
    borderRadius: 10,
    marginBottom: 6,
  },

  subjectName: {
    fontWeight: "600",
  },

  subjectMeta: {
    fontSize: 13,
    color: "#64748b",
  },
});
