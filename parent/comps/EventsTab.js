// parent/comps/EventsTab.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";

import { ErrorState } from "@/common/comps/ErrorState";
import { LoadingState } from "@/common/comps/LoadingState";
import { COLORS, FONT, SPACING } from "@/constants/constants";
import EventCard from "@/event/comps/EventCard";

// ─── Types ────────────────────────────────────

interface EventsTabProps {
  events: any[];
  loading: boolean;
  error?: { message: string } | null;
}

// ─── Component ────────────────────────────────

export function EventsTab({ events, loading, error }: EventsTabProps) {
  if (loading) {
    return <LoadingState text="Loading events..." variant="inline" />;
  }

  if (error) {
    return (
      <ErrorState
        variant="inline"
        severity="error"
        message={error.message}
      />
    );
  }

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
      {/* Count header */}
      <View style={styles.header}>
        <MaterialCommunityIcons
          name="calendar-month"
          size={16}
          color={COLORS.primary}
        />
        <Text style={styles.headerText}>
          {events.length} {events.length === 1 ? "Event" : "Events"}
        </Text>
      </View>

      {/* Event cards */}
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

// ─── Styles ───────────────────────────────────

const styles = StyleSheet.create({
  container: {
    gap: SPACING.sm,
  },

  // ── Count header ──────────────────────────────
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  headerText: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: FONT.wide,
  },

  // ── Empty state ───────────────────────────────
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
    lineHeight: FONT.sm * 1.6,
  },
});