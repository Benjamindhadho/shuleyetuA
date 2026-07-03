// @/parent/comps/EventsTab.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import EventCard from "@/event/comps/EventCard";
import { LoadingState } from "@/common/comps/LoadingState";
import { ErrorState } from "@/common/comps/ErrorState";
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

interface EventsTabProps {
  events: any[];
  loading: boolean;
  error?: { message: string } | null;
}

export function EventsTab({ events, loading, error }: EventsTabProps) {
  if (loading) return <LoadingState text="Loading events..." variant="inline" />;
  if (error) return <ErrorState message={error.message} />;

  if (!events.length) {
    return (
      <View style={styles.empty}>
        <MaterialCommunityIcons
          name="calendar-remove"
          size={48}
          color={COLORS.textMuted}
        />
        <Text style={styles.emptyTitle}>No Events</Text>
        <Text style={styles.emptyText}>
          There are no upcoming events for your school.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons
          name="calendar-month"
          size={18}
          color={COLORS.primary}
        />
        <Text style={styles.headerText}>
          {events.length} {events.length === 1 ? "Event" : "Events"}
        </Text>
      </View>

      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          route={`/event/${event.id}`}
          showSchool={false}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SPACING.xs,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.xs,
  },
  headerText: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: FONT.wide,
  },
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING["2xl"],
    gap: SPACING.sm,
  },
  emptyTitle: {
    fontSize: FONT.lg,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
  },
  emptyText: {
    fontSize: FONT.sm,
    color: COLORS.textMuted,
    textAlign: "center",
    maxWidth: 240,
  },
});
