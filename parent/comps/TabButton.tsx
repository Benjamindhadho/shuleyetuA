import React, { useRef } from "react";
import { TouchableOpacity, StyleSheet, Animated } from "react-native";
import { Text } from "react-native-paper";
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

// ─── Types ───────────────────────────────────
interface TabButtonProps {
  label: string;
  active: boolean;
  onPress: () => void;
  icon?: React.ReactNode;
}

// ─── TabButton ───────────────────────────────
export function TabButton({ label, active, onPress, icon }: TabButtonProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () =>
    Animated.spring(scaleAnim, { toValue: 0.94, useNativeDriver: true, speed: 40, bounciness: 4 }).start();

  const handlePressOut = () =>
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 30, bounciness: 6 }).start();

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        style={[styles.tab, active ? styles.activeTab : styles.inactiveTab]}
      >
        {icon && <>{icon}</>}
        <Text style={[styles.tabText, active ? styles.activeText : styles.inactiveText]}>
          {label}
        </Text>
        {/* Active underline dot */}
        {active && <Animated.View style={styles.activeDot} />}
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingVertical: SPACING.sm - 2,
    paddingHorizontal: SPACING.md - 2,
    borderRadius: RADIUS.button,
    position: "relative",
  },
  activeTab: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  inactiveTab: {
    backgroundColor: COLORS.bgSurface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tabText: {
    fontSize: FONT.sm,
    letterSpacing: 0.2,
  },
  activeText: {
    color: COLORS.white,
    fontWeight: FONT.bold,
  },
  inactiveText: {
    color: COLORS.textSecondary,
    fontWeight: FONT.semibold,
  },
  activeDot: {
    position: "absolute",
    bottom: -1,
    left: "50%",
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primaryLight,
    transform: [{ translateX: -2 }],
  },
});
