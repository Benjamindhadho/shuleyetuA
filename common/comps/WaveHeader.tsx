import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
// Reuse the SVG wave component defined below
//import { HeaderWaveShape } from "./HeaderWaveShape"; 
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

interface WaveHeaderProps {
  label?: string;
  title?: string;
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
  subtitle?: string; // Added a subtitle field for this design
}

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export const WaveHeader = ({
  label = "Welcome Back",
  title = "Alex Johnson",
  subtitle = "School Admin Portal",
  iconName = "view-dashboard-outline",
}: WaveHeaderProps) => {
  return (
    <View style={styles.headerContainer}>
      {/* ─── Background & Texture ─── */}
      <View style={styles.backgroundFill} />
      
      {/* Abstract Pattern Overlay (translucent) */}
      <View style={styles.patternOverlay}>
        {[...Array(6)].map((_, i) => (
          <View key={i} style={[styles.patternBlock, { 
            opacity: 0.03 + (i * 0.01),
            transform: [{ rotate: `${i * 15}deg` }] 
          }]} />
        ))}
      </View>

      {/* ─── Wave Shape (Absolute Bottom) ─── */}
      <View style={styles.waveWrapper}>
        <HeaderWaveShape 
          width={SCREEN_WIDTH} 
          height={60} 
          fill={COLORS.bgScreen} // Matches screen background
        />
      </View>

      {/* ─── Content Layer ─── */}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.textStack}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.title} numberOfLines={1}>{title}</Text>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>

          {/* Icon Badge */}
          <View style={styles.iconBadge}>
            <MaterialCommunityIcons
              name={iconName}
              size={26}
              color={COLORS.white}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

/* ─── Minimal SVG Wave Shape Component (using react-native-svg) ─── */
/* Note: requires `react-native-svg` installed */
import Svg, { Path } from 'react-native-svg';

const HeaderWaveShape = ({ width, height, fill }: { width: number, height: number, fill: string }) => {
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <Path
        d={`M0,0 C${width * 0.3},${height * 0.8} ${width * 0.7},${height * 0.2} ${width},${height} L${width},${height} L0,${height} Z`}
        fill={fill}
      />
    </Svg>
  );
};


/* ─── Styles ────────────────────────────────── */
const styles = StyleSheet.create({
  headerContainer: {
    width: "100%",
    // Height is determined by content + wave area
    position: "relative",
    overflow: "hidden",
  },
  backgroundFill: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.primary, // The main deep blue
    zIndex: -2,
  },
  patternOverlay: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    zIndex: -1,
  },
  patternBlock: {
    width: 80,
    height: 80,
    backgroundColor: COLORS.primaryLighter,
    borderRadius: RADIUS.sm,
    margin: 10,
  },
  waveWrapper: {
    position: "absolute",
    bottom: -1, // overlap slightly to prevent seam
    left: 0,
    right: 0,
    height: 60,
    zIndex: 1,
  },
  content: {
    paddingTop: 60, // Account for status bar + padding
    paddingBottom: 70, // Extra space before the wave starts
    paddingHorizontal: SPACING.pageGutter,
    zIndex: 2,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textStack: {
    flex: 1,
    paddingRight: SPACING.md,
  },
  label: {
    fontSize: FONT.xs,
    fontWeight: FONT.medium,
    color: COLORS.primarySoft, // Light blue/cyan
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  title: {
    fontSize: FONT["3xl"], // Slightly larger than standard
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    letterSpacing: FONT.tight,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: FONT.sm,
    fontWeight: FONT.regular,
    color: COLORS.primaryLighter, // Very light blue
    opacity: 0.8,
  },
  iconBadge: {
    width: 56,
    height: 56,
    borderRadius: 28, // Circular
    backgroundColor: COLORS.primaryLight, // Brighter blue
    alignItems: "center",
    justifyContent: "center",
    // Subtle shadow for lift
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
});
