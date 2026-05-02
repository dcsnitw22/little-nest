import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { colors, fonts, radius, spacing } from "@/lib/theme";

const FEATURES = [
  "Snaps saved forever — no expiry",
  "Full Memory Wall with notes",
  "Direct memory creation",
  "Complete task history",
  "Full weekly nest report",
  "Festival task templates 🎉",
];

function FeatureRow({ text }: { text: string }) {
  return (
    <View style={styles.featureRow}>
      <View style={styles.tickCircle}>
        <Text style={styles.tickMark}>✓</Text>
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

export default function PaywallModal() {
  const router = useRouter();
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient
        colors={["#FDF2F2", "#FDF9F4"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* [1] Leaf */}
          <Text style={styles.leafEmoji}>🌿</Text>

          {/* [2] Title */}
          <Text style={styles.title}>Keep every moment, forever</Text>

          {/* [3] Subtitle */}
          <Text style={styles.subtitle}>
            Your snaps are fading. Upgrade to keep them all — and create
            memories that last.
          </Text>

          {/* [4] Feature list */}
          <View style={styles.featureList}>
            {FEATURES.map((f) => (
              <FeatureRow key={f} text={f} />
            ))}
          </View>

          {/* [5] Toggle Monthly | Annual */}
          <View style={styles.toggleContainer}>
            {(["monthly", "annual"] as const).map((option) => {
              const isActive = billing === option;
              return (
                <Pressable
                  key={option}
                  style={[
                    styles.toggleOption,
                    isActive && styles.toggleOptionActive,
                  ]}
                  onPress={() => setBilling(option)}
                >
                  <Text
                    style={[
                      styles.toggleText,
                      isActive
                        ? styles.toggleTextActive
                        : styles.toggleTextInactive,
                    ]}
                  >
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* [6] Price card */}
          <View style={styles.priceCard}>
            <Text style={styles.priceAmount}>₹99</Text>
            <Text style={styles.pricePeriod}>/ month</Text>
            <Text style={styles.priceBoth}>for both of you</Text>
            <View style={styles.priceFooterDivider} />
            <Text style={styles.priceFooter}>One person pays, both enjoy ♥</Text>
          </View>

          {/* [7] Subscribe button */}
          <Pressable
            style={({ pressed }) => [
              styles.subscribeButton,
              pressed && { opacity: 0.85 },
            ]}
            onPress={() => console.log("Subscribe pressed")}
          >
            <Text style={styles.subscribeText}>Start Nest Forever</Text>
          </Pressable>

          {/* [8] Maybe later */}
          <Pressable onPress={() => router.back()}>
            <Text style={styles.maybeLater}>Maybe later</Text>
          </Pressable>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: 40,
    paddingBottom: 40,
    alignItems: "center",
  },

  // [1]
  leafEmoji: {
    fontSize: 48,
    textAlign: "center",
    marginBottom: 12,
  },

  // [2]
  title: {
    fontFamily: fonts.heading,
    fontSize: 26,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: 8,
  },

  // [3]
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 28,
  },

  // [4]
  featureList: {
    width: "100%",
    gap: 12,
    marginBottom: 28,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  tickCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.secondaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  tickMark: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.secondary,
  },
  featureText: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textPrimary,
    flex: 1,
  },

  // [5]
  toggleContainer: {
    width: "100%",
    flexDirection: "row",
    backgroundColor: colors.primaryLight,
    borderRadius: radius.pill,
    padding: 3,
  },
  toggleOption: {
    flex: 1,
    height: 36,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleOptionActive: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    textAlign: "center",
  },
  toggleTextActive: {
    color: colors.surface,
  },
  toggleTextInactive: {
    color: colors.textSecondary,
  },

  // [6]
  priceCard: {
    width: "100%",
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: 20,
    alignItems: "center",
    marginTop: 12,
  },
  priceAmount: {
    fontFamily: fonts.heading,
    fontSize: 40,
    color: colors.surface,
  },
  pricePeriod: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.surface,
    opacity: 0.85,
  },
  priceBoth: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.surface,
    opacity: 0.75,
    marginTop: 4,
  },
  priceFooterDivider: {
    width: "100%",
    height: 0.5,
    backgroundColor: "rgba(255,255,255,0.3)",
    marginTop: 10,
    marginBottom: 10,
  },
  priceFooter: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.surface,
    opacity: 0.85,
  },

  // [7]
  subscribeButton: {
    width: "100%",
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.primaryDeep,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  subscribeText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.surface,
  },

  // [8]
  maybeLater: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textTertiary,
    textAlign: "center",
    marginTop: 14,
    textDecorationLine: "underline",
  },
});
