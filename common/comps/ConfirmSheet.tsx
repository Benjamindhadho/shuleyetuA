import React, { useEffect, useRef, useCallback } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  Dimensions,
  Platform,
  ViewStyle,
} from "react-native";
import { Feather } from "@expo/vector-icons";

// ─── Types ────────────────────────────────────────────────────────────────────

type Variant = "destructive" | "warning" | "info";

interface Action {
  label: string;
  onPress: () => void;
  loading?: boolean;
}

interface ConfirmSheetProps {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: Variant;
  loading?: boolean;
  style?: ViewStyle;
}

// ─── Config ───────────────────────────────────────────────────────────────────

const SCREEN_HEIGHT = Dimensions.get("window").height;
const SHEET_HEIGHT = 280;

type VariantConfig = {
  icon: React.ComponentProps<typeof Feather>["name"];
  color: string;
  bg: string;
};

const VARIANT_CONFIG: Record<Variant, VariantConfig> = {
  destructive: { icon: "trash-2", color: "#dc2626", bg: "#fef2f2" },
  warning: { icon: "alert-triangle", color: "#d97706", bg: "#fffbeb" },
  info: { icon: "info", color: "#2563eb", bg: "#eff6ff" },
};


// ─── Component ────────────────────────────────────────────────────────────────

export function ConfirmSheet({
  visible,
  onCancel,
  onConfirm,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "destructive",
  loading = false,
  style,
}: ConfirmSheetProps) {
  const slideAnim  = useRef(new Animated.Value(SHEET_HEIGHT)).current;
  const backdropAnim = useRef(new Animated.Value(0)).current;

  const { icon, color, bg } = VARIANT_CONFIG[variant];

  // ── Animation helpers ──────────────────────────────────────────────────────

  const animateIn = useCallback(() => {
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: 0,
        damping: 22,
        stiffness: 280,
        useNativeDriver: true,
      }),
      Animated.timing(backdropAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [slideAnim, backdropAnim]);

  const animateOut = useCallback((onDone?: () => void) => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: SHEET_HEIGHT,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(backdropAnim, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => onDone?.());
  }, [slideAnim, backdropAnim]);

  useEffect(() => {
    if (visible) {
      animateIn();
    } else {
      // Reset for next open without waiting
      slideAnim.setValue(SHEET_HEIGHT);
      backdropAnim.setValue(0);
    }
  }, [visible]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleCancel = useCallback(() => {
    animateOut(onCancel);
  }, [animateOut, onCancel]);

  const handleConfirm = useCallback(() => {
    if (loading) return;
    onConfirm();
  }, [loading, onConfirm]);

  const backdropOpacity = backdropAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.45],
  });

  // ── Confirm button style (variant-aware) ───────────────────────────────────

  const confirmBtnStyle = [
    styles.confirmBtn,
    { backgroundColor: color },
    loading && styles.btnDisabled,
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={handleCancel}
    >
      {/* Backdrop */}
      <Animated.View
        style={[styles.backdrop, { opacity: backdropOpacity }]}
        pointerEvents="none"
      />

      {/* Tap outside to cancel */}
      <Pressable style={styles.dismissArea} onPress={handleCancel} />

      {/* Sheet */}
      <Animated.View
        style={[
          styles.sheet,
          { transform: [{ translateY: slideAnim }] },
          style,
        ]}
      >
        {/* Handle bar */}
        <View style={styles.handle} />

        {/* Icon badge */}
        <View style={[styles.iconWrap, { backgroundColor: bg }]}>
          <Feather name={icon} size={22} color={color} />
        </View>

        {/* Text */}
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>

        {/* Actions */}
        <View style={styles.actions}>
          <Pressable
            style={styles.cancelBtn}
            onPress={handleCancel}
            android_ripple={{ color: "#f3f4f6" }}
            accessibilityRole="button"
            accessibilityLabel={cancelLabel}
          >
            <Text style={styles.cancelLabel}>{cancelLabel}</Text>
          </Pressable>

          <Pressable
            style={confirmBtnStyle}
            onPress={handleConfirm}
            disabled={loading}
            android_ripple={{ color: "rgba(255,255,255,0.2)" }}
            accessibilityRole="button"
            accessibilityLabel={confirmLabel}
            accessibilityState={{ disabled: loading, busy: loading }}
          >
            {loading ? (
              <View style={styles.loadingRow}>
                <Text style={styles.confirmLabel}>Processing...</Text>
              </View>
            ) : (
              <Text style={styles.confirmLabel}>{confirmLabel}</Text>
            )}
          </Pressable>
        </View>

        {/* iOS home indicator spacer */}
        {Platform.OS === "ios" && <View style={{ height: 16 }} />}
      </Animated.View>
    </Modal>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#000",
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
    alignItems: "center",
    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    // Android
    elevation: 16,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#e5e7eb",
    marginBottom: 20,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: "#111827",
    textAlign: "center",
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 28,
    paddingHorizontal: 8,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },
  cancelLabel: {
    fontSize: 15,
    fontWeight: "500",
    color: "#374151",
  },
  confirmBtn: {
    flex: 1,
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#fff",
  },
  btnDisabled: {
    opacity: 0.6,
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
