import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Card, Text } from "react-native-paper";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface EventCardProps {
  event: {
    id: number;
    title: string;
    description?: string;
    startDatetime: string;
    endDatetime: string;
    createdAt: string;
    school?: {
      id: number;
      name: string;
    };
  };

  route: string;

  /** If true → show school details */
  showSchool?: boolean;
}

export default function EventCard({
  event,
  route = `/event/${event.id}`,
  showSchool = false,
}: EventCardProps) {
  const router = useRouter();

  return (
    <TouchableOpacity onPress={() => router.push(route)}>
      <Card style={styles.card}>
        <Card.Content>
          {/* Title */}
          <Text style={styles.title}>{event.title}</Text>

          {/* Description */}
          {event.description ? (
            <Text style={styles.desc}>{event.description}</Text>
          ) : null}

          {/* Time */}
          <View style={styles.row}>
            <MaterialCommunityIcons name="clock-outline" size={16} />
            <Text style={styles.meta}>
              {new Date(event.startDatetime).toLocaleString()} →{" "}
              {new Date(event.endDatetime).toLocaleString()}
            </Text>
          </View>

          {/* School (conditional) */}
          {showSchool && event.school && (
            <View style={styles.row}>
              <MaterialCommunityIcons name="domain" size={16} />
              <Text style={styles.meta}>{event.school.name}</Text>
            </View>
          )}

          {/* Created */}
          <View style={styles.row}>
            <MaterialCommunityIcons name="calendar" size={16} />
            <Text style={styles.meta}>
              {new Date(event.createdAt).toLocaleDateString()}
            </Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
  },
  desc: {
    marginTop: 4,
    color: "#6b7280",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 6,
  },
  meta: {
    color: "#4b5563",
  },
});
