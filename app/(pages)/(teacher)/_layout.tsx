import React, { useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Menu, IconButton, Text } from 'react-native-paper';

import { COLORS, FONT, RADIUS, SHADOW, SPACING } from '@/constants/constants';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

// ─── Header Menu Component ─────────────────────
function TeacherHeaderMenu() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  return (
    <View style={styles.menuContainer}>
      <Menu
        visible={visible}
        onDismiss={() => setVisible(false)}
        anchor={
          <IconButton
            icon="dots-vertical"
            iconColor={COLORS.white}
            size={24}
            onPress={() => setVisible(true)}
          />
        }
        contentStyle={styles.menuContent}
      >
        <Menu.Item 
          onPress={() => { setVisible(false); router.push('/(home)'); }} 
          title="Switch to Home" 
          leadingIcon="home-export-outline"
        />
        <Menu.Item 
          onPress={() => { setVisible(false); /* Add logout logic */ }} 
          title="Logout" 
          leadingIcon="logout"
          titleStyle={{ color: COLORS.error }}
        />
      </Menu>
    </View>
  );
}

// ─── Tab Icon Component ────────────────────────
function TabIcon({ name, color, focused }: { name: any; color: string; focused: boolean }) {
  return (
    <View style={[styles.iconWrapper, focused && styles.iconActive]}>
      <MaterialCommunityIcons name={name} size={24} color={color} />
    </View>
  );
}

export default function TeacherLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.portal.teacher.accent, // Using teacher specific role color
        tabBarInactiveTintColor: COLORS.grey400,
        headerShown: useClientOnlyValue(false, true),
        
        // Modern Floating Tab Bar
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        
        // Teacher Brand Header
        headerStyle: {
          backgroundColor: COLORS.bgHero,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: COLORS.white,
        headerTitleStyle: styles.headerTitle,
        headerRight: () => <TeacherHeaderMenu />,
        // Subtitle/Badge in Header
        headerLeft: () => (
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>TEACHER</Text>
          </View>
        ),
      }}
    >
      <Tabs.Screen
        name="teacher-dashboard"
        options={{
          title: 'Dashboard',
          headerTitle: 'Teacher Console',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name={focused ? 'view-dashboard' : 'view-dashboard-outline'} color={color} focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'My Profile',
          headerTitle: 'Account Settings',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name={focused ? 'account-box' : 'account-box-outline'} color={color} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 24 : 16,
    left: 40, // Narrower bar for just 2 items looks more premium
    right: 40,
    height: 64,
    borderRadius: RADIUS["2xl"],
    backgroundColor: COLORS.bgCard,
    borderTopWidth: 0,
    paddingBottom: 8,
    paddingTop: 8,
    ...SHADOW.lg,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: FONT.semibold,
    marginBottom: 4,
  },
  headerTitle: {
    fontWeight: FONT.extrabold,
    fontSize: FONT.md,
    letterSpacing: FONT.tight_ls,
    marginLeft: -8, // Nudge closer to the badge
  },
  roleBadge: {
    backgroundColor: 'rgba(139, 92, 246, 0.2)', // Teacher purple with alpha
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
    marginLeft: SPACING.pagePadding,
    borderWidth: 1,
    borderColor: COLORS.portal.teacher.accent,
  },
  roleBadgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: FONT.black,
    letterSpacing: 1,
  },
  iconWrapper: {
    width: 48,
    height: 32,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActive: {
    backgroundColor: COLORS.portal.teacher.bg, // Soft purple background for teacher
  },
  menuContainer: {
    marginRight: 8,
  },
  menuContent: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    marginTop: 45,
  },
});
