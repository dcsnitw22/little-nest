import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Tabs, useRouter } from "expo-router";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { colors, fonts } from "@/lib/theme";

const TAB_CONFIG = [
  { name: "index", icon: "🏡", label: "Today" },
  { name: "add", icon: "➕", label: "Add" },
  { name: "memories", icon: "🌸", label: "Memories" },
  { name: "us", icon: "✨", label: "Us" },
];

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const isActive = state.index === index;
        const tab = TAB_CONFIG.find((t) => t.name === route.name) ?? TAB_CONFIG[0];
        return (
          <Pressable
            key={route.key}
            style={styles.tab}
            onPress={() => navigation.navigate(route.name)}
          >
            <Text style={styles.tabIcon}>{tab.icon}</Text>
            <Text
              style={[
                styles.tabLabel,
                isActive ? styles.tabLabelActive : styles.tabLabelInactive,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function AppLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="add" />
      <Tabs.Screen name="memories" />
      <Tabs.Screen name="us" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 60,
    backgroundColor: colors.surface,
    borderTopWidth: 0.5,
    borderTopColor: colors.divider,
    flexDirection: "row",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  tabIcon: {
    fontSize: 20,
  },
  tabLabel: {
    fontSize: 10,
  },
  tabLabelActive: {
    fontFamily: fonts.bodyMedium,
    color: colors.primary,
  },
  tabLabelInactive: {
    fontFamily: fonts.body,
    color: colors.textTertiary,
  },
});
