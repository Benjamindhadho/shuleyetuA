import React, { useRef } from "react";
import { View, StyleSheet, Animated, Pressable, Platform } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

// ─── Types ───────────────────────────────────
interface Teacher {
  id?: string | number;
  name?: string;
  tscNumber?: string;
  subject?: string;
  email?: string;
}

interface TeacherCardProps {
  teacher: Teacher | null | undefined;
  onPress?: () => void;
}

// ─── Detail chip ─────────────────────────────
const DetailChip: React.FC<{
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
}> = ({ icon, label }) => (
  <View style={styles.chip}>
    <MaterialCommunityIcons name={icon} size={13} color={COLORS.success} />
    <Text style={styles.chipText} numberOfLines={1}>
      {label}
    </Text>
  </View>
);

// ─── TeacherCard ─────────────────────────────
export function TeacherCard({ teacher, onPress }: TeacherCardProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  if (!teacher) return null;

  const initials =
    teacher.name
      ?.split(" ")
      .map((n) => n[0]?.toUpperCase())
      .join("")
      .slice(0, 2) || "T";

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
        android_ripple={{ color: COLORS.successBg, borderless: false }}
        style={({ pressed }) => [
          styles.card,
          pressed && Platform.OS === "ios" && { opacity: 0.85 },
        ]}
      >
        {/* Left accent strip */}
        <View style={styles.accentStrip} />

        {/* Avatar */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Name row */}
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={1}>
              {teacher.name || "Unknown Teacher"}
            </Text>
          </View>

          {/* Detail chips */}
          <View style={styles.chipsRow}>
            {teacher.tscNumber && (
              <DetailChip icon="identifier" label={`TSC: ${teacher.tscNumber}`} />
            )}
            {teacher.subject && (
              <DetailChip icon="book-open-outline" label={teacher.subject} />
            )}
            {teacher.email && (
              <DetailChip icon="email-outline" label={teacher.email} />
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

  // Left accent strip — green for teachers
  accentStrip: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: COLORS.success,
    borderTopLeftRadius: RADIUS.card,
    borderBottomLeftRadius: RADIUS.card,
  },

  // Avatar — green tint to distinguish from student (navy)
  avatar: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.avatar,
    backgroundColor: COLORS.successBg,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginLeft: SPACING.xs,
  },
  avatarText: {
    fontSize: FONT.md,
    fontWeight: FONT.extrabold,
    color: COLORS.success,
    letterSpacing: 0.5,
  },

  // Content
  content: {
    flex: 1,
    gap: SPACING.xs,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  name: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tighter,
    flex: 1,
  },

  // Detail chips
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.successBg,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.chip,
  },
  chipText: {
    fontSize: FONT.xs,
    color: COLORS.success,
    fontWeight: FONT.semibold,
    letterSpacing: 0.2,
  },
});
