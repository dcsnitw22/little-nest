import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { colors, fonts, radius, shadow, spacing } from "@/lib/theme";

export default function WelcomeScreen() {
  const [createPressed, setCreatePressed] = useState(false);
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.illustrationCircle}>
          <Text style={styles.illustrationEmoji}>🏡</Text>
        </View>

        <Text style={styles.appName}>Our Little Nest</Text>

        <Text style={styles.tagline1}>Your cozy corner,</Text>
        <Text style={styles.tagline2}>just the two of you 🌿</Text>

        <Pressable
          style={[
            styles.primaryButton,
            createPressed && styles.primaryButtonPressed,
          ]}
          onPressIn={() => setCreatePressed(true)}
          onPressOut={() => setCreatePressed(false)}
          onPress={() => router.push("/(auth)/setup-profile")}
        >
          <Text style={styles.primaryButtonText}>Create our nest</Text>
        </Pressable>

        <Pressable onPress={() => console.log("Join pressed")}>
          <Text style={styles.secondaryLink}>
            Already have an invite link? Join here
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xxl,
  },
  illustrationCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  illustrationEmoji: {
    fontSize: 44,
  },
  appName: {
    fontFamily: fonts.display,
    fontSize: 36,
    color: colors.primary,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  tagline1: {
    fontFamily: fonts.heading,
    fontSize: 18,
    fontStyle: "italic",
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: 2,
  },
  tagline2: {
    fontFamily: fonts.heading,
    fontSize: 18,
    fontStyle: "italic",
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: 40,
  },
  primaryButton: {
    width: "100%",
    height: 52,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    ...shadow,
  },
  primaryButtonPressed: {
    backgroundColor: colors.primaryDeep,
    transform: [{ scale: 0.98 }],
  },
  primaryButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.surface,
    textAlign: "center",
  },
  secondaryLink: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.primary,
    textAlign: "center",
    textDecorationLine: "underline",
  },
});
