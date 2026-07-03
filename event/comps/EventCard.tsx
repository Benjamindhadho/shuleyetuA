import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Card, Text } from "react-native-paper";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
// Import your constants (adjust the import path as necessary)
import { COLORS, FONT, RADIUS, SPACING, SHADOW, COMMON } from "@/constants/constants"; 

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
  route?: string;
  showSchool?: boolean;
}

export default function EventCard({
  event,
  route,
  showSchool = false,
}: EventCardProps) {
  const router = useRouter();
  const targetRoute = route ?? `/event/${event.id}`;

  const startDate = new Date(event.startDatetime);
  const isSameDay = new Date(event.endDatetime).toDateString() === startDate.toDateString();

  return (
    <TouchableOpacity 
      activeOpacity={0.7} 
      onPress={() => router.push(targetRoute)}
    >
      <Card style={styles.card}>
        <Card.Content style={styles.content}>
          {/* Header: Title and Date Badge */}
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Text variant="titleMedium" style={styles.title}>
                {event.title}
              </Text>
              {showSchool && event.school && (
                <View style={styles.schoolBadge}>
                  <MaterialCommunityIcons name="school-outline" size={12} color={COLORS.primary} />
                  <Text style={styles.schoolText}>{event.school.name}</Text>
                </View>
              )}
            </View>
          </View>

          {/* Description */}
          {event.description && (
            <Text numberOfLines={2} style={styles.desc}>
              {event.description}
            </Text>
          )}

          {/* Footer Metadata */}
          <View style={styles.footer}>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="clock-outline" size={16} color={COLORS.primaryLight} />
              <Text style={styles.metaText}>
                {startDate.toLocaleDateString([], { day: 'numeric', month: 'short' })} •{" "}
                {startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>

            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="chevron-right" size={20} color={COLORS.grey400} />
            </View>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    marginHorizontal: SPACING.pagePadding,
    marginBottom: SPACING.md,
    borderRadius: RADIUS.card,
    borderWidth: 1,
    borderColor: COLORS.grey100,
    ...SHADOW.sm,
  },
  content: {
    padding: SPACING.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.xs,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: FONT.md,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    lineHeight: FONT.md * FONT.snug,
  },
  schoolBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primaryBg,
    alignSelf: "flex-start",
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
    marginTop: SPACING.xs,
    gap: 4,
  },
  schoolText: {
    fontSize: FONT.xs,
    color: COLORS.primary,
    fontWeight: FONT.semibold,
  },
  desc: {
    fontSize: FONT.base,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    lineHeight: FONT.base * FONT.normal,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.grey50,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: FONT.sm,
    color: COLORS.textMuted,
    fontWeight: FONT.medium,
  },
});
