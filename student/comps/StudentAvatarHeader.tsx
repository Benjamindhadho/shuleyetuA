import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

// ─── Types ───────────────────────────────────
type Props = {
  firstName: string;
  lastName: string;
  surname?: string;
  subtitle?: string;   // optional role / grade label below name
  size?: "sm" | "md" | "lg";
};

// ─── Size config ──────────────────────────────
const sizeConfig = {
  sm: { avatar: 48, fontSize: FONT.md,   nameSize: FONT.base, subtitleSize: FONT.sm  },
  md: { avatar: 68, fontSize: FONT.xl,   nameSize: FONT.lg,   subtitleSize: FONT.base },
  lg: { avatar: 88, fontSize: FONT["2xl"], nameSize: FONT.xl, subtitleSize: FONT.md  },
};

// ─── StudentHeader ────────────────────────────
export function StudentHeader({
  firstName,
  lastName,
  surname,
  subtitle,
  size = "md",
}: Props) {
  const cfg = sizeConfig[size];

  const initials = [firstName, lastName]
    .filter(Boolean)
    .map((n) => n[0].toUpperCase())
    .join("");

  const fullName = [firstName, lastName, surname].filter(Boolean).join(" ");

  return (
    <View style={styles.container}>
      {/* Decorative ring */}
      <View style={[
        styles.avatarRing,
        { width: cfg.avatar + 10, height: cfg.avatar + 10, borderRadius: (cfg.avatar + 10) / 2 }
      ]}>
        {/* Avatar */}
        <View style={[styles.avatar, { width: cfg.avatar, height: cfg.avatar, borderRadius: cfg.avatar / 2 }]}>
          {initials ? (
            <Text style={[styles.avatarText, { fontSize: cfg.fontSize }]}>
              {initials}
            </Text>
          ) : (
            <MaterialCommunityIcons name="account" size={cfg.fontSize} color={COLORS.white} />
          )}
        </View>
      </View>

      {/* Name */}
      <Text style={[styles.name, { fontSize: cfg.nameSize }]} numberOfLines={1}>
        {fullName || "Unknown Student"}
      </Text>

      {/* Subtitle / role pill */}
      {subtitle ? (
        <View style={styles.subtitlePill}>
          <Text style={[styles.subtitleText, { fontSize: cfg.subtitleSize }]}>
            {subtitle}
          </Text>
        </View>
      ) : (
        <View style={styles.subtitlePill}>
          <MaterialCommunityIcons name="account-school-outline" size={13} color={COLORS.primaryLight} />
          <Text style={[styles.subtitleText, { fontSize: cfg.subtitleSize ?? FONT.sm }]}>
            Student
          </Text>
        </View>
      )}
    </View>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: SPACING.lg,
    gap: SPACING.sm,
  },

  // Avatar ring + circle
  avatarRing: {
    borderWidth: 2,
    borderColor: COLORS.primaryLight + "44",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.xs,
  },
  avatar: {
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  avatarText: {
    color: COLORS.white,
    fontWeight: FONT.extrabold,
    letterSpacing: 1.5,
  },

  // Name
  name: {
    fontWeight: FONT.extrabold,
    color: COLORS.textPrimary,
    letterSpacing: FONT.tighter,
    textAlign: "center",
  },

  // Subtitle pill
  subtitlePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.primaryBg,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.chip,
  },
  subtitleText: {
    color: COLORS.primaryLight,
    fontWeight: FONT.semibold,
    letterSpacing: 0.3,
  },
});
