import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

interface HeroHeaderProps {
  label?: string;
  title?: string;
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const HeroHeader = ({ 
  label = "School Admin", 
  title = "Dashboard", 
  iconName = "shield-check-outline" 
}: HeroHeaderProps) => {
  return (
    <View style={styles.hero}>
      {/* Background Decorative Circles */}
      <View style={styles.heroCircle1} />
      <View style={styles.heroCircle2} />

      <View style={styles.heroContent}>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.heroLabel}>{label}</Text>
            <Text style={styles.heroTitle}>{title}</Text>
          </View>
          
          <View style={styles.heroBadge}>
            <MaterialCommunityIcons
              name={iconName}
              size={20}
              color={COLORS.primaryLight}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hero: {
    backgroundColor: COLORS.primary,
    paddingTop: 52,
    paddingBottom: 28,
    paddingHorizontal: SPACING.pageGutter,
    overflow: "hidden",
    position: "relative",
  },
  heroCircle1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.1,
    top: -60,
    right: -50,
  },
  heroCircle2: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primaryLighter,
    opacity: 0.08,
    bottom: -30,
    left: -30,
  },
  heroContent: {
    zIndex: 2,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroLabel: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.primarySoft,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: FONT["2xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    letterSpacing: FONT.tighter,
  },
  heroBadge: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
});
