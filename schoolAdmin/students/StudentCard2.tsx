import { View, Text, StyleSheet, Pressable, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export function StudentCard({
  student,
  routePath = "/student/[id]",
}) {
  const router = useRouter();

  if (!student) return null;

  const handlePress = () => {
    router.push({
      pathname: routePath,
      params: { id: student.id },
    });
  };

  return (
    <Pressable
      onPress={handlePress}
      android_ripple={{ color: "#e5e7eb" }}
      style={({ pressed }) => [
        styles.card,
        pressed && Platform.OS === "ios" && { opacity: 0.7 },
      ]}
    >
      <View style={styles.leftContent}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {student.firstName?.[0]}
            {student.lastName?.[0]}
          </Text>
        </View>
      </View>

      <View style={styles.rightContent}>
        <Text style={styles.name} numberOfLines={1}>
          {student.firstName} {student.lastName} {student.surname}
        </Text>

        <View style={styles.detailsContainer}>
          <View style={styles.detailItem}>
            <Feather name="hash" size={14} color="#6b7280" />
            <Text style={styles.detailText}>
              ADM: {student.admissionNumber}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Feather name="bookmark" size={14} color="#6b7280" />
            <Text style={styles.detailText}>
              Grade: {student.grade?.name || "—"}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  
  leftContent: {
    marginRight: 14,
  },
  
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  avatarText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2563eb',
  },
  
  rightContent: {
    flex: 1,
    justifyContent: 'center',
  },
  
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  
  detailsContainer: {
    gap: 4,
  },
  
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  
  detailText: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '400',
  },
});
