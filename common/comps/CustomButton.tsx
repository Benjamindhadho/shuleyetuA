// ─────────────────────────────────────────────
//  EduConnect — CustomButton
//  A fully-typed, multi-variant button component
// ─────────────────────────────────────────────

import React, { useRef } from "react";
import {
  TouchableOpacity,
  Animated,
  StyleSheet,
  View,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleProp,
} from "react-native";
import { Text } from "react-native-paper";
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

// ─── Types ───────────────────────────────────

export type ButtonVariant =
  | "primary"      // solid navy — main CTA
  | "secondary"    // solid accent amber
  | "outline"      // navy border, transparent fill
  | "ghost"        // no border, tinted text
  | "danger"       // solid red
  | "success"      // solid green
  | "dark"         // solid white on dark bg (for hero sections)
  | "subtle";      // light grey fill, dark text

export type ButtonSize = "sm" | "md" | "lg";

interface CustomButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;        // leading icon
  iconRight?: React.ReactNode;   // trailing icon
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

// ─── Variant Maps ────────────────────────────

const VARIANT_STYLES: Record<
  ButtonVariant,
  { container: ViewStyle; label: TextStyle; pressedBg: string }
> = {
  primary: {
    container: {
      backgroundColor: COLORS.primary,
      borderWidth: 0,
      ...SHADOW.colored(COLORS.primary),
    },
    label: { color: COLORS.white },
    pressedBg: "#0a3d5c",
  },
  secondary: {
    container: {
      backgroundColor: COLORS.accent,
      borderWidth: 0,
      ...SHADOW.colored(COLORS.accent),
    },
    label: { color: COLORS.white },
    pressedBg: "#d97706",
  },
  outline: {
    container: {
      backgroundColor: "transparent",
      borderWidth: 1.5,
      borderColor: COLORS.primary,
    },
    label: { color: COLORS.primary },
    pressedBg: COLORS.primaryBg,
  },
  ghost: {
    container: {
      backgroundColor: "transparent",
      borderWidth: 0,
    },
    label: { color: COLORS.primary },
    pressedBg: COLORS.primaryBg,
  },
  danger: {
    container: {
      backgroundColor: COLORS.error,
      borderWidth: 0,
      ...SHADOW.colored(COLORS.error),
    },
    label: { color: COLORS.white },
    pressedBg: "#b91c1c",
  },
  success: {
    container: {
      backgroundColor: COLORS.success,
      borderWidth: 0,
      ...SHADOW.colored(COLORS.success),
    },
    label: { color: COLORS.white },
    pressedBg: "#15803d",
  },
  dark: {
    container: {
      backgroundColor: COLORS.white,
      borderWidth: 0,
      ...SHADOW.md,
    },
    label: { color: COLORS.primary },
    pressedBg: COLORS.primaryBg,
  },
  subtle: {
    container: {
      backgroundColor: COLORS.grey100,
      borderWidth: 0,
    },
    label: { color: COLORS.textPrimary },
    pressedBg: COLORS.grey200,
  },
};

const SIZE_STYLES: Record<
  ButtonSize,
  { container: ViewStyle; label: TextStyle; loaderSize: number }
> = {
  sm: {
    container: {
      height: 36,
      paddingHorizontal: SPACING.md,
      borderRadius: RADIUS.sm,
      gap: 6,
    },
    label: {
      fontSize: FONT.sm,
      fontWeight: FONT.semibold,
      letterSpacing: 0.2,
    },
    loaderSize: 14,
  },
  md: {
    container: {
      height: 48,
      paddingHorizontal: SPACING.lg,
      borderRadius: RADIUS.button,
      gap: 8,
    },
    label: {
      fontSize: FONT.base,
      fontWeight: FONT.bold,
      letterSpacing: 0.3,
    },
    loaderSize: 18,
  },
  lg: {
    container: {
      height: 56,
      paddingHorizontal: SPACING.xl,
      borderRadius: RADIUS.md,
      gap: 10,
    },
    label: {
      fontSize: FONT.md,
      fontWeight: FONT.bold,
      letterSpacing: 0.3,
    },
    loaderSize: 22,
  },
};

// ─── Component ───────────────────────────────

const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  onPress,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  labelStyle,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const variantStyle = VARIANT_STYLES[variant];
  const sizeStyle = SIZE_STYLES[size];

  const isDisabled = disabled || loading;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.96,
        useNativeDriver: true,
        speed: 40,
        bounciness: 4,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.88,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 30,
        bounciness: 6,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const loaderColor =
    variant === "outline" || variant === "ghost" || variant === "subtle" || variant === "dark"
      ? COLORS.primary
      : COLORS.white;

  return (
    <Animated.View
      style={[
        fullWidth && styles.fullWidth,
        { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={isDisabled}
        activeOpacity={1}
        style={[
          styles.base,
          sizeStyle.container,
          variantStyle.container,
          fullWidth && styles.fullWidth,
          isDisabled && styles.disabled,
          style,
        ]}
      >
        {/* Leading icon */}
        {!loading && icon && <View style={styles.iconWrap}>{icon}</View>}

        {/* Loading spinner */}
        {loading ? (
          <ActivityIndicator
            size={sizeStyle.loaderSize}
            color={loaderColor}
          />
        ) : (
          <Text
            style={[styles.label, sizeStyle.label, variantStyle.label, labelStyle]}
            numberOfLines={1}
          >
            {label}
          </Text>
        )}

        {/* Trailing icon */}
        {!loading && iconRight && <View style={styles.iconWrap}>{iconRight}</View>}
      </TouchableOpacity>
    </Animated.View>
  );
};

// ─── Styles ──────────────────────────────────

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  fullWidth: {
    width: "100%",
  },
  label: {
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  iconWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: {
    opacity: 0.45,
  },
});

export default CustomButton;


// ─────────────────────────────────────────────
//  USAGE EXAMPLES
// ─────────────────────────────────────────────
//
//  import CustomButton from './components/CustomButton';
//  import { MaterialCommunityIcons } from '@expo/vector-icons';
//
//  // Basic variants
//  <CustomButton label="Sign In"        variant="primary"   onPress={() => {}} />
//  <CustomButton label="Create Account" variant="secondary" onPress={() => {}} />
//  <CustomButton label="Learn More"     variant="outline"   onPress={() => {}} />
//  <CustomButton label="Skip"           variant="ghost"     onPress={() => {}} />
//  <CustomButton label="Delete"         variant="danger"    onPress={() => {}} />
//  <CustomButton label="Approve"        variant="success"   onPress={() => {}} />
//  <CustomButton label="Get Started"    variant="dark"      onPress={() => {}} />
//  <CustomButton label="Cancel"         variant="subtle"    onPress={() => {}} />
//
//  // Sizes
//  <CustomButton label="Small"  size="sm" onPress={() => {}} />
//  <CustomButton label="Medium" size="md" onPress={() => {}} />
//  <CustomButton label="Large"  size="lg" onPress={() => {}} />
//
//  // Full width
//  <CustomButton label="Continue" fullWidth onPress={() => {}} />
//
//  // With icons
//  <CustomButton
//    label="Login"
//    variant="primary"
//    icon={<MaterialCommunityIcons name="login" size={18} color="#fff" />}
//    onPress={() => {}}
//  />
//  <CustomButton
//    label="Next"
//    variant="outline"
//    iconRight={<MaterialCommunityIcons name="arrow-right" size={18} color={COLORS.primary} />}
//    onPress={() => {}}
//  />
//
//  // Loading state
//  <CustomButton label="Saving..." loading onPress={() => {}} />
//
//  // Disabled
//  <CustomButton label="Submit" disabled onPress={() => {}} />
