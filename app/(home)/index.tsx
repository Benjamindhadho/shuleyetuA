import React, { useRef, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { Text, Button, Surface, Divider, useTheme } from "react-native-paper";

const { width } = Dimensions.get("window");


interface Props {
  navigation?: any;
}

// --- Portal card data ---
const portalCards = [
  {
    icon: "👨‍👩‍👧",
    title: "Parent Portal",
    subtitle: "Track your child's progress, fees & results",
    route: "parent/myChild",
    accent: "#0ea5e9",
    bg: "#e0f2fe",
  },
  {
    icon: "🧑‍🏫",
    title: "Teacher",
    subtitle: "Manage classes, assignments & student data",
    route: "teacher/dashboard",
    accent: "#8b5cf6",
    bg: "#ede9fe",
  },
  {
    icon: "📋",
    title: "Class Teacher",
    subtitle: "Your class roster, attendance & reports",
    route: "class-teacher/ClassTeacher",
    accent: "#10b981",
    bg: "#d1fae5",
  },
  {
    icon: "🏫",
    title: "School Admin",
    subtitle: "Full school management & oversight",
    route: "school-admin/school-admin",
    accent: "#f59e0b",
    bg: "#fef3c7",
  },
  {
    icon: "💼",
    title: "Bursar",
    subtitle: "Fee collection, invoices & financial reports",
    route: "Bursar",
    accent: "#ef4444",
    bg: "#fee2e2",
  },
];

// --- Stats for hero section ---
const stats = [
  { value: "2,400+", label: "Students" },
  { value: "180+", label: "Teachers" },
  { value: "98%", label: "Satisfaction" },
];

// --- Animated Portal Card ---
const PortalCard: React.FC<{
  item: (typeof portalCards)[0];
  onPress: () => void;
  delay: number;
}> = ({ item, onPress, delay }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
    >
      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
        <Surface style={[styles.portalCard, { borderLeftColor: item.accent }]} elevation={2}>
          <View style={[styles.portalIconBox, { backgroundColor: item.bg }]}>
            <Text style={styles.portalIcon}>{item.icon}</Text>
          </View>
          <View style={styles.portalTextBox}>
            <Text variant="titleMedium" style={[styles.portalTitle, { color: item.accent }]}>
              {item.title}
            </Text>
            <Text variant="bodySmall" style={styles.portalSubtitle}>
              {item.subtitle}
            </Text>
          </View>
          <Text style={[styles.portalArrow, { color: item.accent }]}>›</Text>
        </Surface>
      </TouchableOpacity>
    </Animated.View>
  );
};

// --- Home Screen ---
const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const heroFade = useRef(new Animated.Value(0)).current;
  const heroSlide = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroFade, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(heroSlide, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  const router = useRouter();

  const navigate = (route: string) => {
    if (navigation) navigation.navigate(route);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0c4a6e" />

      {/* ── HERO SECTION ── */}
      <View style={styles.hero}>
        {/* Decorative circles */}
        <View style={styles.heroCircle1} />
        <View style={styles.heroCircle2} />
        <View style={styles.heroCircle3} />

        <Animated.View
          style={[
            styles.heroContent,
            { opacity: heroFade, transform: [{ translateY: heroSlide }] },
          ]}
        >
          {/* Badge */}
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>🎓 Inter School Management</Text>
          </View>

          <Text style={styles.heroTitle}>Where Every{"\n"}Student Thrives</Text>

          <Text style={styles.heroBody}>
            ShuleYetu brings together parents, teachers, administrators, and
            finance teams on one seamless platform — so nothing falls through
            the cracks and every child gets the attention they deserve.
          </Text>

          {/* Stats row */}
          <View style={styles.statsRow}>
            {stats.map((s, i) => (
              <React.Fragment key={s.label}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{s.value}</Text>
                  <Text style={styles.statLabel}>{s.label}</Text>
                </View>
                {i < stats.length - 1 && <View style={styles.statDivider} />}
              </React.Fragment>
            ))}
          </View>

          {/* Auth buttons */}
          <View style={styles.authRow}>
            <Button
              mode="contained"
              onPress={() => router.push('/(auth)/login')}
              style={styles.loginBtn}
              contentStyle={styles.btnContent}
              labelStyle={styles.loginBtnLabel}
              buttonColor="#ffffff"
              textColor="#0c4a6e"
            >
              Sign In
            </Button>
            <Button
              mode="outlined"
              onPress={() => router('/(auth)/signup')}
              style={styles.signupBtn}
              contentStyle={styles.btnContent}
              labelStyle={styles.signupBtnLabel}
              textColor="#ffffff"
            >
              Create Account
            </Button>
          </View>
        </Animated.View>
      </View>

      {/* ── PORTALS SECTION ── */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text variant="headlineSmall" style={styles.sectionTitle}>
            Choose Your Portal
          </Text>
          <Text variant="bodyMedium" style={styles.sectionSubtitle}>
            Each role has a dedicated space built around what matters most to
            you. Select your portal below to get started.
          </Text>
        </View>

        <View style={styles.portalList}>
          {portalCards.map((item, idx) => (
            <PortalCard
              key={item.route}
              item={item}
              delay={idx * 80}
              onPress={() => router.push(item.route)}
            />
          ))}
        </View>
      </View>

      {/* ── WHY US SECTION ── */}
      <View style={styles.whySection}>
        <Surface style={styles.whyCard} elevation={0}>
          <Text style={styles.whyEmoji}>✨</Text>
          <Text variant="titleLarge" style={styles.whyTitle}>
            Built for African Schools
          </Text>
          <Text variant="bodyMedium" style={styles.whyBody}>
            EduConnect is designed with the realities of local schools in mind —
            affordable, works on low-bandwidth connections, supports multiple
            currencies, and respects the relationship between schools and
            communities. Education technology that actually fits.
          </Text>

          <Divider style={styles.whyDivider} />

          <View style={styles.featureGrid}>
            {[
              { icon: "🔒", text: "Secure & Private" },
              { icon: "📱", text: "Mobile First" },
              { icon: "⚡", text: "Works Offline" },
              { icon: "🌍", text: "Multi-Currency" },
            ].map((f) => (
              <View key={f.text} style={styles.featureItem}>
                <Text style={styles.featureIcon}>{f.icon}</Text>
                <Text variant="labelMedium" style={styles.featureText}>
                  {f.text}
                </Text>
              </View>
            ))}
          </View>
        </Surface>
      </View>

      {/* ── FOOTER CTA ── */}
      <View style={styles.footer}>
        <Text variant="titleMedium" style={styles.footerTitle}>
          Ready to get started?
        </Text>
        <Text variant="bodySmall" style={styles.footerSubtitle}>
          Join thousands of schools already on EduConnect.
        </Text>
        <Button
          mode="contained"
          onPress={() => router.push('/(auth)/signup')}
          style={styles.footerBtn}
          contentStyle={styles.btnContent}
          labelStyle={styles.footerBtnLabel}
          buttonColor="#0c4a6e"
        >
          Get Started Free
        </Button>
        <Text style={styles.footerNote}>
          Already have an account?{" "}
          <Text
            style={styles.footerLink}
            onPress={() => router.push('/(auth)/login')}
          >
            Sign in here
          </Text>
        </Text>
      </View>
    </ScrollView>
  );
};

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  contentContainer: {
    paddingBottom: 40,
  },

  // ── Hero ──
  hero: {
    backgroundColor: "#0c4a6e",
    paddingTop: 60,
    paddingBottom: 48,
    paddingHorizontal: 24,
    overflow: "hidden",
    position: "relative",
  },
  heroCircle1: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "#0ea5e9",
    opacity: 0.12,
    top: -80,
    right: -80,
  },
  heroCircle2: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#38bdf8",
    opacity: 0.1,
    bottom: -40,
    left: -40,
  },
  heroCircle3: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#7dd3fc",
    opacity: 0.08,
    top: 80,
    left: width / 2,
  },
  heroContent: {
    zIndex: 2,
  },
  heroBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  heroBadgeText: {
    color: "#bae6fd",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  heroTitle: {
    fontSize: 38,
    fontWeight: "800",
    color: "#ffffff",
    lineHeight: 46,
    letterSpacing: -0.5,
    marginBottom: 16,
  },
  heroBody: {
    fontSize: 15,
    color: "#bae6fd",
    lineHeight: 24,
    marginBottom: 28,
  },

  // Stats
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "800",
    color: "#ffffff",
    lineHeight: 28,
  },
  statLabel: {
    fontSize: 12,
    color: "#7dd3fc",
    marginTop: 2,
    fontWeight: "500",
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: "rgba(255,255,255,0.2)",
  },

  // Auth buttons
  authRow: {
    flexDirection: "row",
    gap: 12,
  },
  loginBtn: {
    flex: 1,
    borderRadius: 12,
  },
  signupBtn: {
    flex: 1,
    borderRadius: 12,
    borderColor: "rgba(255,255,255,0.5)",
    borderWidth: 1.5,
  },
  btnContent: {
    height: 48,
  },
  loginBtnLabel: {
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.2,
  },
  signupBtnLabel: {
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.2,
  },

  // ── Portals ──
  section: {
    paddingHorizontal: 16,
    paddingTop: 28,
    paddingBottom: 8,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    color: "#64748b",
    lineHeight: 22,
  },
  portalList: {
    gap: 10,
  },
  portalCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    padding: 14,
    backgroundColor: "#ffffff",
    borderLeftWidth: 4,
    gap: 12,
  },
  portalIconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  portalIcon: {
    fontSize: 22,
  },
  portalTextBox: {
    flex: 1,
  },
  portalTitle: {
    fontWeight: "700",
    marginBottom: 2,
  },
  portalSubtitle: {
    color: "#64748b",
    lineHeight: 18,
  },
  portalArrow: {
    fontSize: 26,
    fontWeight: "300",
    lineHeight: 28,
  },

  // ── Why section ──
  whySection: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
  whyCard: {
    backgroundColor: "#0c4a6e",
    borderRadius: 20,
    padding: 24,
  },
  whyEmoji: {
    fontSize: 32,
    marginBottom: 12,
  },
  whyTitle: {
    color: "#ffffff",
    fontWeight: "800",
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  whyBody: {
    color: "#bae6fd",
    lineHeight: 23,
  },
  whyDivider: {
    backgroundColor: "rgba(255,255,255,0.15)",
    marginVertical: 20,
  },
  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    width: "45%",
  },
  featureIcon: {
    fontSize: 18,
  },
  featureText: {
    color: "#e0f2fe",
    fontWeight: "600",
  },

  // ── Footer ──
  footer: {
    paddingHorizontal: 24,
    paddingTop: 28,
    alignItems: "center",
  },
  footerTitle: {
    fontWeight: "800",
    color: "#0f172a",
    textAlign: "center",
    letterSpacing: -0.3,
  },
  footerSubtitle: {
    color: "#64748b",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 20,
  },
  footerBtn: {
    borderRadius: 12,
    width: "100%",
    marginBottom: 16,
  },
  footerBtnLabel: {
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 0.2,
  },
  footerNote: {
    color: "#94a3b8",
    fontSize: 14,
    textAlign: "center",
  },
  footerLink: {
    color: "#0c4a6e",
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});

export default HomeScreen;
