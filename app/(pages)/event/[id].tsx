import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { Text, Card, Divider } from "react-native-paper";
import { useLocalSearchParams } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

// Styling Constants
import { COLORS, FONT, RADIUS, SPACING, SHADOW, COMMON, formatDateTime, formatDate } from "@/constants/constants"; 

import { useEvents } from "@/event/hooks/useEvents";
import { LoadingState } from "@/common/comps/LoadingState";
import { ErrorState } from "@/common/comps/ErrorState";

export default function EventDetailPage() {
  const { id } = useLocalSearchParams();
  const { events, loading, error } = useEvents();

  const event = events?.find((e: any) => String(e.id) === String(id));

  if (loading) return <LoadingState text="Loading event details..." />;
  if (error) return <ErrorState message={error.message} />;

  if (!event) {
    return (
      <View style={COMMON.center}>
        <MaterialCommunityIcons name="calendar-search" size={48} color={COLORS.grey300} />
        <Text style={[COMMON.textMuted, { marginTop: SPACING.md }]}>Event not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={COMMON.screen} contentContainerStyle={{ paddingBottom: SPACING["10"] }}>
      {/* Header / Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.categoryLabel}>EVENT DETAILS</Text>
        <Text style={styles.mainTitle}>{event.title}</Text>
        
        <View style={styles.dateTimeContainer}>
          <View style={styles.dateTimeRow}>
            <MaterialCommunityIcons name="clock-outline" size={20} color={COLORS.primaryLight} />
            <View>
              <Text style={styles.dateText}>
                {formatDateTime(event.startDatetime)}
              </Text>
              <Text style={styles.toText}>to</Text>
              <Text style={styles.dateText}>
                {formatDateTime(event.endDatetime)}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        {/* About Section */}
        <Card style={styles.infoCard}>
          <Card.Content>
            <Text style={styles.sectionHeader}>About this Event</Text>
            <Text style={styles.descriptionText}>
              {event.description || "No description provided for this event."}
            </Text>
          </Card.Content>
        </Card>

        {/* School Section */}
        {event.school && (
          <Card style={styles.infoCard}>
            <Card.Content>
              <Text style={styles.sectionHeader}>Location & School</Text>
              <View style={styles.row}>
                <View style={styles.iconCircle}>
                  <MaterialCommunityIcons name="domain" size={20} color={COLORS.primary} />
                </View>
                <Text style={styles.schoolName}>{event.school.name}</Text>
              </View>
            </Card.Content>
          </Card>
        )}

        {/* Audit Info Section */}
        <View style={styles.auditContainer}>
          <View style={styles.auditItem}>
            <MaterialCommunityIcons name="calendar-plus" size={14} color={COLORS.textMuted} />
            <Text style={styles.auditText}>Created {formatDate(event.createdAt)}</Text>
          </View>
          <View style={styles.auditItem}>
            <MaterialCommunityIcons name="update" size={14} color={COLORS.textMuted} />
            <Text style={styles.auditText}>Modified {formatDate(event.updatedAt)}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: COLORS.bgHero,
    paddingHorizontal: SPACING.pagePadding,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
    borderBottomLeftRadius: RADIUS["2xl"],
    borderBottomRightRadius: RADIUS["2xl"],
    ...SHADOW.md,
  },
  categoryLabel: {
    color: COLORS.primaryLight,
    fontSize: FONT.xs,
    fontWeight: FONT.extrabold,
    letterSpacing: FONT.widest,
    marginBottom: SPACING.xs,
  },
  mainTitle: {
    color: COLORS.white,
    fontSize: FONT.xl,
    fontWeight: FONT.bold,
    lineHeight: FONT.xl * FONT.tight,
    marginBottom: SPACING.md,
  },
  dateTimeContainer: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  },
  dateTimeRow: {
    flexDirection: "row",
    gap: SPACING.md,
  },
  dateText: {
    color: COLORS.white,
    fontSize: FONT.base,
    fontWeight: FONT.semibold,
  },
  toText: {
    color: COLORS.primarySoft,
    fontSize: FONT.xs,
    marginVertical: 2,
    fontWeight: FONT.medium,
    fontStyle: 'italic',
  },
  body: {
    paddingHorizontal: SPACING.pagePadding,
    marginTop: -SPACING.md, // Pulls content slightly into the hero for a layered look
  },
  infoCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.card,
    marginBottom: SPACING.md,
    ...SHADOW.sm,
    borderWidth: 1,
    borderColor: COLORS.grey100,
  },
  sectionHeader: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    textTransform: "uppercase",
    letterSpacing: FONT.wide,
    marginBottom: SPACING.sm,
  },
  descriptionText: {
    fontSize: FONT.base,
    color: COLORS.textSecondary,
    lineHeight: FONT.base * FONT.relaxed,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.primaryBg,
    alignItems: "center",
    justifyContent: "center",
  },
  schoolName: {
    fontSize: FONT.md,
    fontWeight: FONT.semibold,
    color: COLORS.primary,
  },
  auditContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: SPACING.sm,
  },
  auditItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  auditText: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
  },
});
