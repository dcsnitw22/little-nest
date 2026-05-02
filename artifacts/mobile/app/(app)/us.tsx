import React from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, fonts, radius, shadow, spacing } from "@/lib/theme";

// ─── Sub-components ───────────────────────────────────────────────

function ReportCard() {
  return (
    <LinearGradient
      colors={["#9A85C4", "#B09EDC"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.reportCard}
    >
      <Text style={styles.reportTitle}>Arjun & Priya's week</Text>
      <Text style={styles.reportPeriod}>Apr 19 – Apr 25, 2025</Text>

      <View style={styles.statsRow}>
        {[
          { value: "31", label: "tasks done" },
          { value: "7", label: "snaps sent" },
          { value: "26🔥", label: "day streak" },
        ].map(({ value, label }) => (
          <View key={label} style={styles.statBox}>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
          </View>
        ))}
      </View>
    </LinearGradient>
  );
}

type ContributorRowProps = {
  initial: string;
  avatarColor: string;
  name: string;
  tasks: string;
  barWidth: string;
  barColor: string;
};

function ContributorRow({
  initial,
  avatarColor,
  name,
  tasks,
  barWidth,
  barColor,
}: ContributorRowProps) {
  return (
    <View style={styles.contributorRow}>
      <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.contributorName}>{name}</Text>
        <Text style={styles.contributorTasks}>{tasks}</Text>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: barWidth, backgroundColor: barColor },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

function ShareCard() {
  return (
    <View style={styles.shareCard}>
      <Text style={styles.shareTitle}>You're a great team this week 💕</Text>
      <Text style={styles.shareSubtitle}>Share your nest report</Text>

      <View style={styles.shareButtons}>
        <Pressable
          style={({ pressed }) => [
            styles.shareButton,
            { backgroundColor: colors.primary },
            pressed && { opacity: 0.85 },
          ]}
          onPress={() => console.log("Instagram pressed")}
        >
          <Text style={styles.shareButtonText}>Instagram</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.shareButton,
            { backgroundColor: "#25D366" },
            pressed && { opacity: 0.85 },
          ]}
          onPress={() => console.log("WhatsApp pressed")}
        >
          <Text style={styles.shareButtonText}>WhatsApp</Text>
        </Pressable>
      </View>
    </View>
  );
}

// ─── Main screen ──────────────────────────────────────────────────

export default function UsScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerLeft}>This week</Text>
          <Text style={styles.headerRight}>Apr 19–25</Text>
        </View>

        {/* [1] Report card */}
        <ReportCard />

        {/* [2] Section label */}
        <Text style={styles.sectionLabel}>CONTRIBUTORS</Text>

        {/* [3] Contributor rows */}
        <ContributorRow
          initial="A"
          avatarColor="#D4A853"
          name="Arjun — 16 tasks"
          tasks="dishes, trash, groceries..."
          barWidth="55%"
          barColor="#D4A853"
        />
        <ContributorRow
          initial="P"
          avatarColor="#C97B7B"
          name="Priya — 15 tasks"
          tasks="plants, laundry, cooking..."
          barWidth="50%"
          barColor="#C97B7B"
        />

        {/* [4] Share card */}
        <ShareCard />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: 100,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },
  headerLeft: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.textPrimary,
  },
  headerRight: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textTertiary,
  },

  // Report card
  reportCard: {
    borderRadius: radius.lg,
    padding: 18,
    marginBottom: spacing.lg,
  },
  reportTitle: {
    fontFamily: fonts.heading,
    fontSize: 16,
    color: colors.surface,
  },
  reportPeriod: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.surface,
    opacity: 0.75,
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: 4,
  },
  statBox: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
  statValue: {
    fontFamily: fonts.bodyMedium,
    fontSize: 24,
    color: colors.surface,
  },
  statLabel: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.surface,
    opacity: 0.75,
    textAlign: "center",
  },

  // Section label
  sectionLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.textTertiary,
    letterSpacing: 0.8,
    marginBottom: 10,
  },

  // Contributor row
  contributorRow: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: spacing.sm,
    ...shadow,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.surface,
  },
  contributorName: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textPrimary,
  },
  contributorTasks: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textTertiary,
    marginTop: 2,
    marginBottom: 6,
  },
  progressTrack: {
    height: 3,
    borderRadius: 100,
    backgroundColor: colors.divider,
  },
  progressFill: {
    height: 3,
    borderRadius: 100,
  },

  // Share card
  shareCard: {
    backgroundColor: colors.primaryPale,
    borderRadius: radius.md,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    marginTop: spacing.sm,
  },
  shareTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.primaryDeep,
  },
  shareSubtitle: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textTertiary,
    marginTop: 4,
    marginBottom: 12,
  },
  shareButtons: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  shareButton: {
    flex: 1,
    height: 40,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  shareButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.surface,
  },
});
