import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

interface GlassHeaderProps {
  label?: string;
  title?: string;
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const GlassHeader = ({
  label = "Academic Portal",
  title = "Overview",
  iconName = "sparkles",
}: GlassHeaderProps) => {
  return (
    <View style={styles.root}>
      {/* ─── Vibrant Gradient Base ─── */}
      <View style={styles.gradientBase}>
        <View style={styles.glowSpot1} />
        <View style={styles.glowSpot2} />
      </View>

      <View style={styles.content}>
        {/* ─── Frosted "Glass" Container ─── */}
        <View style={styles.glassCard}>
          <View style={styles.row}>
            <View style={styles.textStack}>
              <View style={styles.labelWrapper}>
                <View style={styles.labelDot} />
                <Text style={styles.labelText}>{label}</Text>
              </View>
              <Text style={styles.titleText}>{title}</Text>
            </View>

            <View style={styles.iconCircle}>
              <MaterialCommunityIcons
                name={iconName}
                size={22}
                color={COLORS.white}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: COLORS.bgScreen,
    paddingBottom: SPACING.md,
  },
  gradientBase: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 180,
    backgroundColor: COLORS.primary, // Fallback
    overflow: "hidden",
  },
  // Creates a faux-gradient glow effect without extra libraries
  glowSpot1: {
    position: "absolute",
    top: -50,
    right: -20,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.4,
  },
  glowSpot2: {
    position: "absolute",
    bottom: -20,
    left: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.primaryLighter,
    opacity: 0.2,
  },
  content: {
    paddingTop: 60,
    paddingHorizontal: SPACING.pageGutter,
  },
  glassCard: {
    backgroundColor: "rgba(255, 255, 255, 0.15)", // Translucent white
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.25)", // Subtle "glass" edge
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textStack: {
    flex: 1,
  },
  labelWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  labelDot: {
    width: 8,
    height: 2,
    backgroundColor: COLORS.primaryLighter,
    marginRight: 6,
    borderRadius: 1,
  },
  labelText: {
    fontSize: FONT.xs,
    fontWeight: FONT.semibold,
    color: COLORS.white,
    opacity: 0.8,
    textTransform: "uppercase",
    letterSpacing: 1.5,
  },
  titleText: {
    fontSize: FONT["2xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.white,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.lg,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
});
