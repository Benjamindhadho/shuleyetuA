import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONT, SPACING, RADIUS } from "@/constants/constants";

// ─── Types ───────────────────────────────────
export type LoadingVariant =
  | "fullscreen"  // flex:1, centered — for whole-page loads
  | "inline"      // compact row — inside a card or list
  | "overlay"     // semi-transparent overlay on top of content
  | "card";       // self-contained card with shadow

interface LoadingStateProps {
  text?: string;
  variant?: LoadingVariant;
  color?: string;
}

// ─── Pulse animation helper ───────────────────
const usePulse = () => {
  const anim = useRef(new Animated.Value(0.6)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1,   duration: 700, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0.6, duration: 700, useNativeDriver: true }),
      ])
    ).start();
    return () => anim.stopAnimation();
  }, []);
  return anim;
};

// ─── Spinner core ─────────────────────────────
const Spinner: React.FC<{ color: string; size?: number }> = ({
  color,
  size = 56,
}) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      })
    ).start();
    return () => rotateAnim.stopAnimation();
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const iconSize = size * 0.48;

  return (
    <View style={[spinnerStyles.wrap, { width: size, height: size, borderRadius: size / 2, borderColor: color + "22" }]}>
      <Animated.View style={[spinnerStyles.ring, { width: size, height: size, borderRadius: size / 2, borderTopColor: color, transform: [{ rotate }] }]} />
      <View style={spinnerStyles.icon}>
        <MaterialCommunityIcons name="school" size={iconSize} color={color} />
      </View>
    </View>
  );
};

const spinnerStyles = StyleSheet.create({
  wrap: {
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  ring: {
    position: "absolute",
    borderWidth: 2.5,
    borderColor: "transparent",
    borderTopColor: COLORS.primaryLight,
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
});

// ─── Dot row for inline variant ───────────────
const BouncingDots: React.FC<{ color: string }> = ({ color }) => {
  const dots = [0, 1, 2].map((i) => {
    const anim = useRef(new Animated.Value(0)).current;
    useEffect(() => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 140),
          Animated.timing(anim, { toValue: -5, duration: 300, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0,  duration: 300, useNativeDriver: true }),
        ])
      ).start();
      return () => anim.stopAnimation();
    }, []);
    return anim;
  });

  return (
    <View style={dotStyles.row}>
      {dots.map((anim, i) => (
        <Animated.View
          key={i}
          style={[dotStyles.dot, { backgroundColor: color, transform: [{ translateY: anim }] }]}
        />
      ))}
    </View>
  );
};

const dotStyles = StyleSheet.create({
  row: { flexDirection: "row", gap: 5, alignItems: "center" },
  dot: { width: 7, height: 7, borderRadius: 4 },
});

// ─── LoadingState ─────────────────────────────
export function LoadingState({
  text = "Loading...",
  variant = "fullscreen",
  color = COLORS.primaryLight,
}: LoadingStateProps) {
  const pulseAnim = usePulse();

  // ── Fullscreen ──
  if (variant === "fullscreen") {
    return (
      <View style={styles.fullscreen}>
        <Spinner color={color} size={64} />
        <Animated.Text style={[styles.fullscreenText, { opacity: pulseAnim }]}>
          {text}
        </Animated.Text>
      </View>
    );
  }

  // ── Inline ──
  if (variant === "inline") {
    return (
      <View style={styles.inline}>
        <BouncingDots color={color} />
        <Text style={styles.inlineText}>{text}</Text>
      </View>
    );
  }

  // ── Overlay ──
  if (variant === "overlay") {
    return (
      <View style={styles.overlay}>
        <View style={styles.overlayBox}>
          <Spinner color={color} size={52} />
          <Text style={styles.overlayText}>{text}</Text>
        </View>
      </View>
    );
  }

  // ── Card ──
  if (variant === "card") {
    return (
      <View style={styles.cardWrap}>
        <Spinner color={color} size={48} />
        <Animated.Text style={[styles.cardText, { opacity: pulseAnim }]}>
          {text}
        </Animated.Text>
      </View>
    );
  }

  return null;
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  // Fullscreen
  fullscreen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.bgScreen,
    gap: SPACING.md,
    paddingHorizontal: SPACING.pageGutter,
  },
  fullscreenText: {
    fontSize: FONT.base,
    fontWeight: FONT.semibold,
    color: COLORS.textMuted,
    letterSpacing: 0.3,
    textAlign: "center",
  },

  // Inline
  inline: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
  },
  inlineText: {
    fontSize: FONT.sm,
    fontWeight: FONT.medium,
    color: COLORS.textMuted,
    letterSpacing: 0.2,
  },

  // Overlay
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlayLight,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 99,
  },
  overlayBox: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    alignItems: "center",
    gap: SPACING.md,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    minWidth: 160,
  },
  overlayText: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.textSecondary,
    letterSpacing: 0.3,
    textAlign: "center",
  },

  // Card
  cardWrap: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.card,
    padding: SPACING.lg,
    alignItems: "center",
    gap: SPACING.sm,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardText: {
    fontSize: FONT.sm,
    fontWeight: FONT.medium,
    color: COLORS.textMuted,
    letterSpacing: 0.3,
  },
});
