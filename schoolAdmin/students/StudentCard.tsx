import React, { useRef } from "react";
import { View, StyleSheet, Animated, Pressable, Platform } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

// ─── Types ───────────────────────────────────
interface Student {
  id: string | number;
  firstName?: string;
  lastName?: string;
  surname?: string;
}

interface StudentCardProps {
  student: Student | null | undefined;
  routePath?: string;
}

// ─── StudentCard ──────────────────────────────
export function StudentCard({
  student,
  routePath = "/student/[id]",
}: StudentCardProps) {
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  if (!student) return null;

  const initials = [student.firstName, student.lastName]
    .filter(Boolean)
    .map((n) => n![0].toUpperCase())
    .join("");

  const fullName = [student.firstName, student.lastName, student.surname]
    .filter(Boolean)
    .join(" ");

  const handlePress = () =>
    router.push({ pathname: routePath, params: { id: student.id } });

  const handlePressIn = () =>
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();

  const handlePressOut = () =>
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        android_ripple={{ color: COLORS.primaryBg, borderless: false }}
        style={({ pressed }) => [
          styles.card,
          pressed && Platform.OS === "ios" && { opacity: 0.85 },
        ]}
      >
        {/* Left accent strip */}
        <View style={styles.accentStrip} />

        {/* Avatar */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials || "S"}</Text>
        </View>

        {/* Name */}
        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={1}>
            {fullName || "Unknown Student"}
          </Text>
          <View style={styles.subRow}>
            <MaterialCommunityIcons
              name="account-outline"
              size={13}
              color={COLORS.grey400}
            />
            <Text style={styles.subText}>Student</Text>
          </View>
        </View>

        {/* Chevron */}
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={COLORS.grey300}
        />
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

  // Left accent strip
  accentStrip: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: COLORS.primaryLight,
    borderTopLeftRadius: RADIUS.card,
    borderBottomLeftRadius: RADIUS.card,
  },

  // Avatar
  avatar: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.avatar,
    backgroundColor: COLORS.primaryBg,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginLeft: SPACING.xs,
  },
  avatarText: {
    fontSize: FONT.md,
    fontWeight: FONT.extrabold,
    color: COLORS.primary,
    letterSpacing: 0.5,
  },

  // Content
  content: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tighter,
  },
  subRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  subText: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
    fontWeight: FONT.medium,
    letterSpacing: 0.2,
  },
});
