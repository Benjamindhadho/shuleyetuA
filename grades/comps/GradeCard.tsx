import React, { useRef } from "react";
import { View, StyleSheet, Animated, Pressable, Platform } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

// ─── Types ───────────────────────────────────
interface Grade {
  id?: string | number;
  name?: string;
  studentCount?: number;
  teacherName?: string;
}

interface GradeCardProps {
  grade: Grade | null | undefined;
  onPress?: () => void;
}

// ─── GradeCard ────────────────────────────────
export function GradeCard({ grade, onPress }: GradeCardProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  if (!grade) return null;

  const initials =
    grade.name
      ?.split(" ")
      .map((n) => n[0]?.toUpperCase())
      .join("")
      .slice(0, 2) || "G";

  const pressIn = () =>
    Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true, speed: 40, bounciness: 4 }).start();

  const pressOut = () =>
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 30, bounciness: 6 }).start();

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        android_ripple={{ color: COLORS.accentBg, borderless: false }}
        style={({ pressed }) => [
          styles.card,
          pressed && Platform.OS === "ios" && { opacity: 0.85 },
        ]}
      >
        {/* Left accent strip — amber for grades */}
        <View style={styles.accentStrip} />

        {/* Avatar */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={1}>
            {grade.name || "Unknown Grade"}
          </Text>

          <View style={styles.metaRow}>
            {/* Student count */}
            {grade.studentCount !== undefined && (
              <View style={styles.metaChip}>
                <MaterialCommunityIcons
                  name="account-group-outline"
                  size={13}
                  color={COLORS.accent}
                />
                <Text style={styles.metaText}>
                  {grade.studentCount} student{grade.studentCount !== 1 ? "s" : ""}
                </Text>
              </View>
            )}

            {/* Class teacher */}
            {grade.teacherName && (
              <View style={styles.metaChip}>
                <MaterialCommunityIcons
                  name="account-tie-outline"
                  size={13}
                  color={COLORS.accent}
                />
                <Text style={styles.metaText} numberOfLines={1}>
                  {grade.teacherName}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Chevron */}
        {onPress && (
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color={COLORS.grey300}
          />
        )}
      </Pressable>
    </Animated.View>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.card,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    padding: SPACING.md,
    gap: SPACING.sm,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW.xs,
  },

  // Amber accent strip for grades
  accentStrip: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: COLORS.accent,
    borderTopLeftRadius: RADIUS.card,
    borderBottomLeftRadius: RADIUS.card,
  },

  // Avatar
  avatar: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.avatar,
    backgroundColor: COLORS.accentBg,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginLeft: SPACING.xs,
  },
  avatarText: {
    fontSize: FONT.md,
    fontWeight: FONT.extrabold,
    color: COLORS.accent,
    letterSpacing: 0.5,
  },

  // Content
  content: {
    flex: 1,
    gap: SPACING.xs,
  },
  name: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tighter,
  },

  // Meta chips
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  metaChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.accentBg,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.chip,
  },
  metaText: {
    fontSize: FONT.xs,
    color: COLORS.accent,
    fontWeight: FONT.semibold,
    letterSpacing: 0.2,
  },
});
