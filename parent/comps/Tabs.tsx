import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { TabButton } from "./TabButton";
import { COLORS, FONT, SPACING, RADIUS, SHADOW } from "@/constants/constants";

// ─── Types ───────────────────────────────────
interface Tab {
  key: string;
  label: string;
  icon?: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  showAdd?: boolean;
  addRoute?: string;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (key: string) => void;
}

// ─── Tabs ────────────────────────────────────
export function Tabs({ tabs, activeTab, onChange }: TabsProps) {
  const router = useRouter();
  const active = tabs.find((t) => t.key === activeTab);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {/* ── Tab buttons ── */}
        <View style={styles.tabsRow}>
          {tabs.map((t) => (
            <TabButton
              key={t.key}
              label={t.label}
              active={activeTab === t.key}
              onPress={() => onChange(t.key)}
              icon={
                t.icon ? (
                  <MaterialCommunityIcons
                    name={t.icon}
                    size={15}
                    color={activeTab === t.key ? COLORS.white : COLORS.textSecondary}
                  />
                ) : undefined
              }
            />
          ))}
        </View>

        {/* ── Add button ── */}
        {active?.showAdd && active?.addRoute && (
          <TouchableOpacity
            onPress={() => router.push(active.addRoute!)}
            style={styles.addButton}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name="plus" size={16} color={COLORS.white} />
            <Text style={styles.addText}>Add</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Bottom border track */}
      <View style={styles.borderTrack} />
    </View>
  );
}

// ─── Styles ──────────────────────────────────
const styles = StyleSheet.create({
  wrapper: {
    marginVertical: SPACING.sm,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.pagePadding,
    paddingVertical: SPACING.xs,
    gap: SPACING.sm,
  },
  tabsRow: {
    flexDirection: "row",
    gap: SPACING.sm,
    flexShrink: 1,
    flexWrap: "nowrap",
  },

  // Add button
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    backgroundColor: COLORS.primaryLight,
    paddingVertical: SPACING.sm - 2,
    paddingHorizontal: SPACING.sm + 2,
    borderRadius: RADIUS.button,
    ...SHADOW.colored(COLORS.primaryLight),
    flexShrink: 0,
  },
  addText: {
    color: COLORS.white,
    fontSize: FONT.sm,
    fontWeight: FONT.bold,
    letterSpacing: 0.2,
  },

  // Decorative bottom border
  borderTrack: {
    height: 1,
    backgroundColor: COLORS.border,
    marginTop: SPACING.xs,
    marginHorizontal: SPACING.pagePadding,
  },
});
