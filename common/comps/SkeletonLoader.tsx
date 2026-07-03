import React, { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";

// ─── Types ────────────────────────────────────────────────────────────────────

type Variant = "card" | "row" | "avatar-row";

interface SkeletonLoaderProps {
  rows?: number;
  variant?: Variant;
  style?: ViewStyle;
}

interface SkeletonBoxProps {
  width: number | `${number}%`;
  height: number;
  borderRadius?: number;
  style?: ViewStyle;
  shimmerValue: Animated.Value;
}

// ─── Shimmer Box ──────────────────────────────────────────────────────────────

function SkeletonBox({
  width,
  height,
  borderRadius = 6,
  style,
  shimmerValue,
}: SkeletonBoxProps) {
  const backgroundColor = shimmerValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#e5e7eb", "#f3f4f6"],
  });

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor,
        },
        style,
      ]}
    />
  );
}

// ─── Variants ─────────────────────────────────────────────────────────────────

function CardSkeleton({ shimmerValue }: { shimmerValue: Animated.Value }) {
  return (
    <View style={styles.card}>
      {/* Image placeholder */}
      <SkeletonBox
        width="100%"
        height={160}
        borderRadius={8}
        shimmerValue={shimmerValue}
        style={{ marginBottom: 12 }}
      />
      {/* Title line */}
      <SkeletonBox
        width="70%"
        height={14}
        shimmerValue={shimmerValue}
        style={{ marginBottom: 8 }}
      />
      {/* Subtitle lines */}
      <SkeletonBox
        width="90%"
        height={12}
        shimmerValue={shimmerValue}
        style={{ marginBottom: 6 }}
      />
      <SkeletonBox
        width="55%"
        height={12}
        shimmerValue={shimmerValue}
      />
    </View>
  );
}

function RowSkeleton({ shimmerValue }: { shimmerValue: Animated.Value }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowContent}>
        <SkeletonBox
          width="75%"
          height={13}
          shimmerValue={shimmerValue}
          style={{ marginBottom: 7 }}
        />
        <SkeletonBox
          width="45%"
          height={11}
          shimmerValue={shimmerValue}
        />
      </View>
      <SkeletonBox width={56} height={28} borderRadius={8} shimmerValue={shimmerValue} />
    </View>
  );
}

function AvatarRowSkeleton({ shimmerValue }: { shimmerValue: Animated.Value }) {
  return (
    <View style={styles.row}>
      {/* Avatar circle */}
      <SkeletonBox
        width={44}
        height={44}
        borderRadius={22}
        shimmerValue={shimmerValue}
        style={{ marginRight: 12, flexShrink: 0 }}
      />
      <View style={styles.rowContent}>
        <SkeletonBox
          width="60%"
          height={13}
          shimmerValue={shimmerValue}
          style={{ marginBottom: 7 }}
        />
        <SkeletonBox
          width="80%"
          height={11}
          shimmerValue={shimmerValue}
        />
      </View>
    </View>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function SkeletonLoader({
  rows = 3,
  variant = "row",
  style,
}: SkeletonLoaderProps) {
  const shimmerValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerValue, {
          toValue: 1,
          duration: 900,
          useNativeDriver: false,
        }),
        Animated.timing(shimmerValue, {
          toValue: 0,
          duration: 900,
          useNativeDriver: false,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [shimmerValue]);

  const renderItem = (index: number) => {
    switch (variant) {
      case "card":
        return <CardSkeleton key={index} shimmerValue={shimmerValue} />;
      case "avatar-row":
        return <AvatarRowSkeleton key={index} shimmerValue={shimmerValue} />;
      case "row":
      default:
        return <RowSkeleton key={index} shimmerValue={shimmerValue} />;
    }
  };

  return (
    <View style={[styles.container, style]}>
      {Array.from({ length: rows }, (_, i) => renderItem(i))}
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    elevation: 1,
  },
  row: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 1,
  },
  rowContent: {
    flex: 1,
    marginRight: 12,
  },
});
