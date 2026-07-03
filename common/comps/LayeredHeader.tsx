import React from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

interface LayeredHeaderProps {
  label?: string;
  title?: string;
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
  stat?: string; // e.g., "Active" or "Term 2"
}

export const LayeredHeader = ({
  label = "Grade 1",
  title = "Class Teacher",
  stat = "Academic Year 2026",
  iconName = "rhombus-split",
}: LayeredHeaderProps) => {
  return (
    <View style={styles.root}>
      {/* ─── Angled Background ─── */}
      <View style={styles.backgroundPlate}>
        <View style={styles.accentBar} />
      </View>

      <View style={styles.container}>
        {/* ─── Content Card ─── */}
        <View style={styles.mainCard}>
          <View style={styles.cardInner}>
            <View style={styles.textContainer}>
              <Text style={styles.labelText}>{label}</Text>
              <Text style={styles.titleText}>{title}</Text>
              
              <View style={styles.statTag}>
                <View style={styles.dot} />
                <Text style={styles.statText}>{stat}</Text>
              </View>
            </View>

            {/* Floating Action-style Icon */}
            <View style={styles.iconContainer}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons
                  name={iconName}
                  size={24}
                  color={COLORS.white}
                />
              </View>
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
  backgroundPlate: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 140,
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 80, // Unique angled look
    overflow: "hidden",
  },
  accentBar: {
    position: "absolute",
    top: -20,
    left: -20,
    width: 100,
    height: 200,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.15,
    transform: [{ rotate: "45deg" }],
  },
  container: {
    paddingTop: 50,
    paddingHorizontal: SPACING.pageGutter,
  },
  mainCard: {
    backgroundColor: COLORS.primaryLighter, // Very light version of primary
    borderRadius: RADIUS.xl,
    padding: 2, // Border effect
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },
  cardInner: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl - 2,
    padding: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textContainer: {
    flex: 1,
  },
  labelText: {
    fontSize: FONT.xs,
    fontWeight: FONT.bold,
    color: COLORS.primary,
    opacity: 0.6,
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  titleText: {
    fontSize: FONT.xl,
    fontWeight: FONT.extrabold,
    color: COLORS.primary,
    marginVertical: 2,
  },
  statTag: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    backgroundColor: "rgba(0,0,0,0.04)",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primaryLight,
    marginRight: 6,
  },
  statText: {
    fontSize: FONT.xs,
    color: COLORS.primary,
    fontWeight: FONT.medium,
  },
  iconContainer: {
    marginLeft: SPACING.md,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
});
