import React, { useState } from 'react';
import { Pressable, View, StyleSheet, Platform } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Menu, Divider, IconButton } from 'react-native-paper';

import { COLORS, FONT, RADIUS, SPACING, SHADOW } from '@/constants/constants';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { isAuthenticated } from '@/auth/authContext';

// ─── Header Menu Component ─────────────────────
function HeaderRightMenu() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();
  
  // Dummy auth state - replace with your actual auth logic
  const isLoggedIn = true; 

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
        {!isAuthenticated ? (
          <Menu.Item 
            onPress={() => { setVisible(false); router.push('/login'); }} 
            title="Login" 
            leadingIcon="login"
          />
        ) : (
          <Menu.Item 
            onPress={() => { setVisible(false); /* Add logout logic */ }} 
            title="Logout" 
            leadingIcon="logout"
            titleStyle={{ color: COLORS.error }}
          />
        )}
      </Menu>
    </View>
  );
}

// ─── Tab Bar Icon ─────────────────────────────
function TabIcon({ name, color, focused }: { name: any; color: string; focused: boolean }) {
  return (
    <View style={[styles.iconWrapper, focused && styles.iconActive]}>
      <MaterialCommunityIcons name={name} size={22} color={color} />
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.primaryLight,
        tabBarInactiveTintColor: COLORS.grey400,
        headerShown: useClientOnlyValue(false, true),
        
        // Modern Floating Tab Bar Styling
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        
        // Elegant Header Styling
        headerStyle: {
          backgroundColor: COLORS.bgHero,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: COLORS.white,
        headerTitleStyle: styles.headerTitle,
        headerRight: () => <HeaderRightMenu />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name={focused ? 'home-variant' : 'home-variant-outline'} color={color} focused={focused} />
          ),
          headerTitle: 'EduConnect',
        }}
      />

      <Tabs.Screen
        name="login"
        options={{
          title: 'Login',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name={focused ? 'view-grid' : 'view-grid-outline'} color={color} focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="indexx"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon name="chart-box-outline" color={color} focused={focused} />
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
    left: 16,
    right: 16,
    height: 64,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.bgCard,
    borderTopWidth: 0,
    paddingBottom: 8,
    paddingTop: 8,
    ...SHADOW.lg, // Give it that floating depth
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: FONT.semibold,
    marginBottom: 4,
  },
  headerTitle: {
    fontWeight: FONT.extrabold,
    fontSize: FONT.md,
    letterSpacing: FONT.tight_ls,
  },
  iconWrapper: {
    width: 40,
    height: 32,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActive: {
    backgroundColor: COLORS.primaryBg,
  },
  menuContainer: {
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuContent: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    marginTop: 40, // Adjust based on header height
  },
});
