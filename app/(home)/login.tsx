import { handleLogin } from "@/auth/auth";
import CustomButton from "@/common/comps/CustomButton";
import { COLORS, FONT, RADIUS, SHADOW, SPACING } from "@/constants/constants";
import { useApolloClient } from "@apollo/client/react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Surface, Text, TextInput } from "react-native-paper";

export default function LoginScreen() {
  const router = useRouter();
  const client = useApolloClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  // ── Entrance animations ──
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(32)).current;
  const cardFade = useRef(new Animated.Value(0)).current;
  const cardSlide = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(cardFade, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(cardSlide, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const onLogin = async () => {
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await handleLogin(client, email, password);

      console.log("Logged in user:", result.user);

      router.replace(result.redirectRoute);
    } catch (err: any) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero Header ── */}
        <View style={styles.hero}>
          <View style={styles.heroCircle1} />
          <View style={styles.heroCircle2} />

          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            {/* Logo mark */}
            <View style={styles.logoWrap}>
              <MaterialCommunityIcons
                name="school"
                size={32}
                color={COLORS.primaryLight}
              />
            </View>

            <Text style={styles.heroTitle}>Welcome back</Text>
            <Text style={styles.heroSub}>
              Sign in to your EduConnect account
            </Text>
          </Animated.View>
        </View>

        {/* ── Form Card ── */}
        <Animated.View
          style={[
            styles.cardWrap,
            { opacity: cardFade, transform: [{ translateY: cardSlide }] },
          ]}
        >
          <Surface style={styles.card} elevation={3}>
            {/* Email */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email address</Text>
              <View
                style={[
                  styles.inputWrap,
                  emailFocused && styles.inputWrapFocused,
                  !!error && styles.inputWrapError,
                ]}
              >
                <MaterialCommunityIcons
                  name="email-outline"
                  size={20}
                  color={emailFocused ? COLORS.primaryLight : COLORS.grey400}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={email}
                  onChangeText={(v) => {
                    setEmail(v);
                    setError(null);
                  }}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  placeholder="you@example.com"
                  placeholderTextColor={COLORS.grey400}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={styles.textInput}
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                  contentStyle={styles.textInputContent}
                  theme={{ colors: { background: "transparent" } }}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.fieldGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.label}>Password</Text>
                <TouchableOpacity
                  onPress={() => router.push("/forgot-password")}
                >
                  <Text style={styles.forgotLink}>Forgot password?</Text>
                </TouchableOpacity>
              </View>
              <View
                style={[
                  styles.inputWrap,
                  passwordFocused && styles.inputWrapFocused,
                  !!error && styles.inputWrapError,
                ]}
              >
                <MaterialCommunityIcons
                  name="lock-outline"
                  size={20}
                  color={passwordFocused ? COLORS.primaryLight : COLORS.grey400}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={password}
                  onChangeText={(v) => {
                    setPassword(v);
                    setError(null);
                  }}
                  onFocus={() => setPasswordFocused(true)}
                  onBlur={() => setPasswordFocused(false)}
                  placeholder="Enter your password"
                  placeholderTextColor={COLORS.grey400}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  style={styles.textInput}
                  underlineColor="transparent"
                  activeUnderlineColor="transparent"
                  contentStyle={styles.textInputContent}
                  theme={{ colors: { background: "transparent" } }}
                  right={
                    <TextInput.Icon
                      icon={showPassword ? "eye-off-outline" : "eye-outline"}
                      color={COLORS.grey400}
                      onPress={() => setShowPassword((v) => !v)}
                    />
                  }
                />
              </View>
            </View>

            {/* Error */}
            {error && (
              <View style={styles.errorBox}>
                <MaterialCommunityIcons
                  name="alert-circle-outline"
                  size={16}
                  color={COLORS.error}
                />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            {/* Submit */}
            <CustomButton
              label="Sign In"
              onPress={onLogin}
              loading={loading}
              variant="primary"
              size="lg"
              fullWidth
              style={styles.submitBtn}
              icon={
                !loading ? (
                  <MaterialCommunityIcons
                    name="login"
                    size={20}
                    color={COLORS.white}
                  />
                ) : undefined
              }
            />

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social row  */}
            <View style={styles.socialRow}>
              {(["google", "microsoft-windows", "apple"] as const).map(
                (provider) => (
                  <TouchableOpacity
                    key={provider}
                    style={styles.socialBtn}
                    activeOpacity={0.75}
                  >
                    <MaterialCommunityIcons
                      name={provider}
                      size={22}
                      color={COLORS.textPrimary}
                    />
                  </TouchableOpacity>
                ),
              )}
            </View>
          </Surface>

          {/* Sign up link */}
          <View style={styles.signupRow}>
            <Text style={styles.signupText}>Dont have an account? </Text>
            <TouchableOpacity
              onPress={() => router.push("/signup")}
              activeOpacity={0.7}
            >
              <Text style={styles.signupLink}>Sign up free</Text>
            </TouchableOpacity>
          </View>

          {/* Portal selector hint */}
          <TouchableOpacity
            style={styles.portalHint}
            onPress={() => router.push("/")}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={15}
              color={COLORS.grey400}
            />
            <Text style={styles.portalHintText}>Back to portal selection</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },

  // Hero
  hero: {
    backgroundColor: COLORS.primary,
    paddingTop: 64,
    paddingBottom: 40,
    paddingHorizontal: SPACING.pageGutter,
    overflow: "hidden",
    position: "relative",
  },
  heroCircle1: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.1,
    top: -60,
    right: -60,
  },
  heroCircle2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: COLORS.primaryLighter,
    opacity: 0.08,
    bottom: 0,
    left: -40,
  },
  logoWrap: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.md,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  heroTitle: {
    fontSize: FONT["2xl"],
    fontWeight: FONT.extrabold,
    color: COLORS.white,
    letterSpacing: FONT.tighter,
    marginBottom: SPACING.xs,
  },
  heroSub: {
    fontSize: FONT.base,
    color: COLORS.primarySoft,
    fontWeight: FONT.medium,
  },

  // Card
  cardWrap: {
    flex: 1,
    backgroundColor: COLORS.bgScreen,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: SPACING["7"],
    paddingHorizontal: SPACING.pagePadding,
    paddingBottom: SPACING["10"],
    minHeight: 480,
  },
  card: {
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },

  // Fields
  fieldGroup: {
    marginBottom: SPACING.md,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.xs,
  },
  label: {
    fontSize: FONT.sm,
    fontWeight: FONT.semibold,
    color: COLORS.textSecondary,
    letterSpacing: 0.3,
    textTransform: "uppercase",
    marginBottom: SPACING.xs,
  },
  forgotLink: {
    fontSize: FONT.sm,
    color: COLORS.primaryLight,
    fontWeight: FONT.semibold,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.input,
    backgroundColor: COLORS.bgSurface,
    overflow: "hidden",
  },
  inputWrapFocused: {
    borderColor: COLORS.primaryLight,
    backgroundColor: COLORS.white,
    ...SHADOW.sm,
  },
  inputWrapError: {
    borderColor: COLORS.error,
  },
  inputIcon: {
    marginLeft: SPACING.sm + 2,
  },
  textInput: {
    flex: 1,
    backgroundColor: "transparent",
    fontSize: FONT.base,
    color: COLORS.textPrimary,
    height: 52,
  },
  textInputContent: {
    paddingLeft: SPACING.sm,
    paddingTop: 0,
    paddingBottom: 0,
  },

  // Error
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.errorBg,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.error,
  },
  errorText: {
    flex: 1,
    fontSize: FONT.sm,
    color: COLORS.error,
    fontWeight: FONT.medium,
  },

  // Button
  submitBtn: {
    marginTop: SPACING.sm,
  },

  // Divider
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    fontSize: FONT.xs,
    color: COLORS.textMuted,
    fontWeight: FONT.semibold,
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },

  // Social
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: SPACING.md,
  },
  socialBtn: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.bgSurface,
  },

  // Footer links
  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  signupText: {
    fontSize: FONT.base,
    color: COLORS.textSecondary,
  },
  signupLink: {
    fontSize: FONT.base,
    color: COLORS.primaryLight,
    fontWeight: FONT.bold,
  },
  portalHint: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
  },
  portalHintText: {
    fontSize: FONT.sm,
    color: COLORS.grey400,
    fontWeight: FONT.medium,
  },
});
