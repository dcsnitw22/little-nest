import React from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { colors, fonts, radius, shadow, spacing } from "@/lib/theme";

export default function PartnerJoinedScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>
        {/* [1] Celebration emoji */}
        <Text style={styles.celebration}>🎉</Text>

        {/* [2] Title */}
        <Text style={styles.title}>Priya joined!</Text>

        {/* [3] Avatar pair */}
        <View style={styles.avatarRow}>
          <View style={[styles.avatar, { backgroundColor: "#D4A853" }]}>
            <Text style={styles.avatarLetter}>A</Text>
          </View>

          <Text style={styles.heart}>♥</Text>

          <View style={[styles.avatar, { backgroundColor: "#C97B7B" }]}>
            <Text style={styles.avatarLetter}>P</Text>
          </View>
        </View>

        {/* [4] Body text */}
        <Text style={styles.body}>
          Your nest is ready. Add your first task together 🌸
        </Text>

        {/* [5] Primary button */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.replace("/(app)")}
        >
          <Text style={styles.buttonText}>Add our first task</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xxl,
  },
  celebration: {
    fontSize: 64,
    textAlign: "center",
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 32,
    color: colors.primary,
    textAlign: "center",
    marginBottom: 20,
  },
  avatarRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.lg,
    marginBottom: 20,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarLetter: {
    fontFamily: fonts.bodyMedium,
    fontSize: 22,
    color: colors.surface,
  },
  heart: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.primary,
  },
  body: {
    fontFamily: fonts.heading,
    fontSize: 18,
    fontStyle: "italic",
    color: colors.textSecondary,
    textAlign: "center",
    paddingHorizontal: spacing.xxl,
    marginBottom: 40,
  },
  button: {
    width: "100%",
    height: 52,
    backgroundColor: colors.secondary,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    ...shadow,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.surface,
    textAlign: "center",
  },
});
