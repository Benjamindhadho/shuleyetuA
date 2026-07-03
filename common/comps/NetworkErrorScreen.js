// common/comps/NetworkErrorScreen.tsx
import { useNetwork } from "@/common/context/NetworkContext";
import { COLORS, FONT, RADIUS, SPACING } from "@/constants/constants";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Animated, StyleSheet, useEffect, View } from "react-native";
import { Button, Text } from "react-native-paper";

export function NetworkErrorScreen() {
  const { recheckConnection, connectionType } = useNetwork();
  const [checking, setChecking] = useState(false);

  // Pulse animation on the icon
  const pulse = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, []);

  const handleRetry = async () => {
    setChecking(true);
    await recheckConnection();
    // Give NetInfo a moment to propagate the new state
    setTimeout(() => setChecking(false), 800);
  };

  return (
    <View style={styles.root}>
      {/* Background decoration */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />

      <View style={styles.content}>
        {/* Animated icon */}
        <Animated.View
          style={[styles.iconWrap, { transform: [{ scale: pulse }] }]}
        >
          <MaterialCommunityIcons
            name="wifi-off"
            size={48}
            color={COLORS.primaryLight}
          />
        </Animated.View>

        {/* Text */}
        <Text style={styles.title}>No Connection</Text>
        <Text style={styles.subtitle}>
          You appear to be offline. Check your Wi-Fi or mobile data and try
          again.
        </Text>

        {/* Connection type hint */}
        {connectionType && connectionType !== "none" && (
          <View style={styles.connectionBadge}>
            <MaterialCommunityIcons
              name="signal-off"
              size={13}
              color={COLORS.textMuted}
            />
            <Text style={styles.connectionText}>
              Connected via {connectionType} but no internet
            </Text>
          </View>
        )}

        {/* Tips card */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>Things to try</Text>
          {[
            "Toggle airplane mode off and on",
            "Move closer to your router",
            "Check if mobile data is enabled",
            "Restart your device",
          ].map((tip) => (
            <View key={tip} style={styles.tipRow}>
              <MaterialCommunityIcons
                name="circle-small"
                size={20}
                color={COLORS.primaryLight}
              />
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>

        {/* Retry button */}
        <Button
          mode="contained"
          onPress={handleRetry}
          loading={checking}
          disabled={checking}
          style={styles.retryBtn}
          contentStyle={styles.retryBtnContent}
          labelStyle={styles.retryBtnLabel}
          buttonColor={COLORS.primaryLight}
          icon="refresh"
        >
          {checking ? "Checking..." : "Try Again"}
        </Button>
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  // Background decoration
  circle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.06,
    top: -80,
    right: -80,
  },
  circle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.primaryLighter,
    opacity: 0.05,
    bottom: -60,
    left: -60,
  },

  content: {
    alignItems: "center",
    paddingHorizontal: SPACING.pageGutter,
    width: "100%",
    gap: SPACING.md,
  },

  // Icon
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: RADIUS.full,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    marginBottom: SPACING.xs,
  },

  // Text
  title: {
    fontSize: FONT["2xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    letterSpacing: FONT.tighter,
    textAlign: "center",
  },
  subtitle: {
    fontSize: FONT.base,
    color: COLORS.primarySoft,
    textAlign: "center",
    lineHeight: FONT.base * 1.6,
    maxWidth: 280,
  },

  // Connection type badge
  connectionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: RADIUS.chip,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  connectionText: {
    fontSize: FONT.xs,
    color: COLORS.primarySoft,
    fontWeight: FONT.medium,
  },

  // Tips card
  tipsCard: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: RADIUS.card,
    padding: SPACING.md,
    width: "100%",
    gap: SPACING.xs,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  tipsTitle: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    color: COLORS.primarySoft,
    textTransform: "uppercase",
    letterSpacing: FONT.wide,
    marginBottom: SPACING.xs,
  },
  tipRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  tipText: {
    fontSize: FONT.sm,
    color: COLORS.primarySoft,
    flex: 1,
  },

  // Button
  retryBtn: {
    borderRadius: RADIUS.button,
    width: "100%",
    marginTop: SPACING.xs,
  },
  retryBtnContent: {
    height: 52,
  },
  retryBtnLabel: {
    fontSize: FONT.base,
    fontWeight: FONT.bold,
    letterSpacing: FONT.wide,
    color: COLORS.primary,
  },
});
