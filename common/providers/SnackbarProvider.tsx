// common/context/SnackbarContext.tsx
import { COLORS, FONT, RADIUS, SHADOW, SPACING } from "@/constants/constants";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { createContext, ReactNode, useContext, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

// ─── Types ────────────────────────────────────

type SnackbarType = "success" | "error" | "info" | "warning";

type SnackbarOptions = {
  type?: SnackbarType;
  duration?: number;
  actionLabel?: string;
  onAction?: () => void;
};

type SnackbarContextType = {
  showSnackbar: (message: string, options?: SnackbarOptions) => void;
};

// ─── Config ───────────────────────────────────

type TypeConfig = {
  bg: string;
  icon: string;
  actionColor: string;
};

const TYPE_CONFIG: Record<SnackbarType, TypeConfig> = {
  success: {
    bg: COLORS.success,
    icon: "check-circle-outline",
    actionColor: COLORS.successLight,
  },
  error: {
    bg: COLORS.error,
    icon: "alert-circle-outline",
    actionColor: COLORS.errorLight,
  },
  warning: {
    bg: COLORS.warning,
    icon: "alert-outline",
    actionColor: COLORS.warningLight,
  },
  info: {
    bg: COLORS.grey800,
    icon: "information-outline",
    actionColor: COLORS.primarySoft,
  },
};

// ─── Context ──────────────────────────────────

const SnackbarContext = createContext<SnackbarContextType | undefined>(
  undefined,
);

// ─── Provider ─────────────────────────────────

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState<SnackbarType>("info");
  const [duration, setDuration] = useState(3000);
  const [action, setAction] = useState<
    { label: string; onPress: () => void } | undefined
  >(undefined);

  // Reanimated values
  const translateY = useSharedValue(80);
  const opacity = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const animateIn = () => {
    translateY.value = withSpring(0, { damping: 20, stiffness: 300 });
    opacity.value = withTiming(1, { duration: 200 });
  };

  const animateOut = (onDone: () => void) => {
    translateY.value = withTiming(80, { duration: 220 });
    opacity.value = withTiming(0, { duration: 180 }, (finished) => {
      if (finished) runOnJS(onDone)();
    });
  };

  const showSnackbar = (msg: string, options?: SnackbarOptions) => {
    setMessage(msg);
    setType(options?.type ?? "info");
    setDuration(options?.duration ?? 3000);
    setAction(
      options?.actionLabel && options?.onAction
        ? { label: options.actionLabel, onPress: options.onAction }
        : undefined,
    );
    setVisible(true);
    animateIn();

    // Auto-dismiss
    setTimeout(() => {
      animateOut(() => setVisible(false));
    }, options?.duration ?? 3000);
  };

  const hideSnackbar = () => {
    animateOut(() => setVisible(false));
  };

  const config = TYPE_CONFIG[type];

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}

      {visible && (
        <View style={styles.wrapper} pointerEvents="box-none">
          <Animated.View
            style={[
              styles.snackbar,
              { backgroundColor: config.bg },
              animatedStyle,
            ]}
          >
            {/* Icon */}
            <MaterialCommunityIcons
              name={config.icon as any}
              size={20}
              color={COLORS.white}
              style={styles.icon}
            />

            {/* Message */}
            <Text style={styles.message} numberOfLines={2}>
              {message}
            </Text>

            {/* Optional action */}
            {action && (
              <Text
                style={[styles.actionLabel, { color: config.actionColor }]}
                onPress={() => {
                  action.onPress();
                  hideSnackbar();
                }}
              >
                {action.label}
              </Text>
            )}

            {/* Dismiss X */}
            <MaterialCommunityIcons
              name="close"
              size={18}
              color={`${COLORS.white}99`}
              onPress={hideSnackbar}
              style={styles.closeIcon}
            />
          </Animated.View>
        </View>
      )}
    </SnackbarContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error("useSnackbar must be used within SnackbarProvider");
  }
  return context;
};

// ─── Styles ───────────────────────────────────

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 40 : 28,
    left: SPACING.md,
    right: SPACING.md,
    alignItems: "center",
    zIndex: 9999,
  },
  snackbar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: RADIUS["2xl"],
    paddingVertical: SPACING.sm + 2,
    paddingLeft: SPACING.sm,
    paddingRight: SPACING.xs,
    width: "100%",
    ...SHADOW.lg,
  },
  icon: {
    marginRight: SPACING.xs,
    flexShrink: 0,
  },
  message: {
    flex: 1,
    color: COLORS.white,
    fontSize: FONT.sm,
    fontWeight: FONT.medium,
    lineHeight: FONT.sm * 1.5,
  },
  actionLabel: {
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    marginLeft: SPACING.sm,
    marginRight: SPACING.xs,
    letterSpacing: FONT.wide,
    textTransform: "uppercase",
    flexShrink: 0,
  },
  closeIcon: {
    padding: SPACING.xs,
    flexShrink: 0,
  },
});
