import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { colors, fonts, radius, shadow, spacing } from "@/lib/theme";

function HeaderTitle() {
  return (
    <View style={{ alignItems: "center" }}>
      <Text
        style={{
          fontFamily: fonts.bodyMedium,
          fontSize: 16,
          color: colors.textPrimary,
        }}
      >
        Invite your partner
      </Text>
      <Text
        style={{
          fontFamily: fonts.body,
          fontSize: 12,
          color: colors.textTertiary,
          marginTop: 1,
        }}
      >
        Step 2 of 2
      </Text>
    </View>
  );
}

export default function InvitePartnerScreen() {
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    console.log("Copy pressed");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: () => <HeaderTitle />,
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
          headerBackTitle: "",
          headerTintColor: colors.primary,
        }}
      />

      <View style={styles.content}>
        <View style={{ height: spacing.xl }} />

        {/* Instruction */}
        <Text style={styles.instruction}>Send this link to Priya</Text>

        {/* Link card */}
        <View style={styles.linkCard}>
          <Text style={styles.linkText} numberOfLines={1}>
            ourlittlenest.app/join/ARJ-XK92
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.copyButton,
              pressed && styles.copyButtonPressed,
            ]}
            onPress={handleCopy}
          >
            <Text style={[styles.copyIcon, copied && { color: colors.surface }]}>
              {copied ? "✓" : "📋"}
            </Text>
          </Pressable>
        </View>

        {/* WhatsApp button */}
        <Pressable
          style={({ pressed }) => [
            styles.whatsappButton,
            pressed && { opacity: 0.85 },
          ]}
          onPress={() => router.push("/(auth)/partner-joined")}
        >
          <Text style={styles.whatsappIcon}>💬</Text>
          <Text style={styles.whatsappText}>Send on WhatsApp</Text>
        </Pressable>

        {/* Share button */}
        <Pressable
          style={({ pressed }) => [
            styles.shareButton,
            pressed && { opacity: 0.7 },
          ]}
          onPress={() => router.push("/(auth)/partner-joined")}
        >
          <Text style={styles.shareText}>Share link</Text>
        </Pressable>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Skip link */}
        <Pressable onPress={() => router.push("/(auth)/partner-joined")}>
          <Text style={styles.skipText}>Skip for now, use solo</Text>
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
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  instruction: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: 20,
  },
  linkCard: {
    backgroundColor: colors.primaryPale,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.primaryLight,
    padding: 18,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  linkText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.primary,
    flex: 1,
    marginRight: spacing.sm,
  },
  copyButton: {
    width: 36,
    height: 36,
    backgroundColor: colors.primaryLight,
    borderRadius: radius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  copyButtonPressed: {
    backgroundColor: colors.primary,
  },
  copyIcon: {
    fontSize: 15,
  },
  whatsappButton: {
    height: 52,
    backgroundColor: "#25D366",
    borderRadius: radius.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  whatsappIcon: {
    fontSize: 18,
  },
  whatsappText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.surface,
  },
  shareButton: {
    height: 52,
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  shareText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.primary,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.divider,
  },
  dividerText: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textTertiary,
  },
  skipText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textTertiary,
    textAlign: "center",
    textDecorationLine: "underline",
  },
});
