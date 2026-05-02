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
import { useRouter } from "expo-router";
import { colors, fonts, radius, spacing } from "@/lib/theme";

// ─── Hardcoded data ───────────────────────────────────────────────
const PARTNER1 = { name: "Arjun", initial: "A", color: "#D4A853" };
const PARTNER2 = { name: "Priya", initial: "P", color: "#C97B7B" };
const TODAY = { day: "Friday", date: "Apr 25" };
const STREAK = 14;
const TASKS_DONE = 3;
const TASKS_TOTAL = 5;

// ─── Sub-components ───────────────────────────────────────────────

function StickyHeader() {
  return (
    <View style={styles.header}>
      {/* Left: avatar pair + names */}
      <View style={styles.headerLeft}>
        <View style={styles.avatarStack}>
          <View style={[styles.avatarSmall, { backgroundColor: PARTNER1.color }]}>
            <Text style={styles.avatarSmallText}>{PARTNER1.initial}</Text>
          </View>
          <View
            style={[
              styles.avatarSmall,
              { backgroundColor: PARTNER2.color, marginLeft: -10 },
            ]}
          >
            <Text style={styles.avatarSmallText}>{PARTNER2.initial}</Text>
          </View>
        </View>
        <View>
          <Text style={styles.coupleNames}>
            {PARTNER1.name} & {PARTNER2.name}
          </Text>
          <Text style={styles.nestLabel}>Our Little Nest ✦</Text>
        </View>
      </View>

      {/* Right: date */}
      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.dateDay}>{TODAY.day}</Text>
        <Text style={styles.dateDate}>{TODAY.date}</Text>
      </View>
    </View>
  );
}

function ProgressBanner() {
  const progress = TASKS_DONE / TASKS_TOTAL;
  return (
    <LinearGradient
      colors={["#C97B7B", "#D4899A", "#E0A890"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.banner}
    >
      {/* Decorative leaf */}
      <Text style={styles.bannerLeaf}>🌿</Text>

      <Text style={styles.bannerGreeting}>Good evening! ✦</Text>
      <Text style={styles.bannerSub}>Today's cozy plan for both of you</Text>

      {/* Progress bar track */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
      <Text style={styles.progressLabel}>
        {TASKS_DONE} of {TASKS_TOTAL} tasks complete
      </Text>
    </LinearGradient>
  );
}

function StreakBadge() {
  return (
    <View style={styles.streak}>
      <Text style={{ fontSize: 18 }}>🔥</Text>
      <Text style={styles.streakText}>{STREAK}-day streak</Text>
      <View style={{ flex: 1 }} />
      <Text style={styles.streakHint}>keep it going</Text>
    </View>
  );
}

// ─── Task Card variants ───────────────────────────────────────────

function CheckCircle({
  done,
  color,
}: {
  done: boolean;
  color?: string;
}) {
  if (done) {
    return (
      <View style={[styles.checkCircle, { backgroundColor: colors.secondary }]}>
        <Text style={styles.checkMark}>✓</Text>
      </View>
    );
  }
  return (
    <View
      style={[
        styles.checkCircle,
        { backgroundColor: "transparent", borderWidth: 1.5, borderColor: "#D0B8B0" },
      ]}
    />
  );
}

function MetaDot({ color }: { color: string }) {
  return (
    <View
      style={{
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: color,
      }}
    />
  );
}

// Card 1 — Done (chai)
function DoneCard() {
  return (
    <View
      style={[
        styles.card,
        { borderLeftColor: PARTNER2.color },
      ]}
    >
      <CheckCircle done />
      <View style={{ flex: 1 }}>
        <Text style={[styles.taskName, styles.taskNameDone]}>Make chai</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>⏰ 5:00 PM</Text>
          <MetaDot color={PARTNER2.color} />
          <Text style={styles.metaText}>Priya · snap sent</Text>
        </View>
      </View>
      <View style={styles.cameraBadge}>
        <Text style={{ fontSize: 12 }}>📷</Text>
      </View>
    </View>
  );
}

// Card 2 — Ringing/Active (dishes)
function RingingCard() {
  return (
    <View
      style={[
        styles.card,
        {
          borderLeftColor: colors.accent,
          shadowColor: colors.accent,
          shadowOpacity: 0.35,
          shadowRadius: 8,
          elevation: 6,
        },
      ]}
    >
      {/* "Now!" absolute badge */}
      <View style={styles.nowBadge}>
        <Text style={styles.nowBadgeText}>Now!</Text>
      </View>

      <CheckCircle done={false} />
      <View style={{ flex: 1 }}>
        <Text style={styles.taskName}>Wash dishes</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>⏰ 7:30 PM</Text>
          <MetaDot color={colors.accent} />
          <Text style={styles.metaText}>{PARTNER1.name}</Text>
        </View>
      </View>
    </View>
  );
}

// Card 3 — Pending (plants)
function PendingCard() {
  return (
    <View style={[styles.card, { borderLeftColor: colors.accent }]}>
      <CheckCircle done={false} />
      <View style={{ flex: 1 }}>
        <Text style={styles.taskName}>Water the plants</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>⏰ 8:00 PM</Text>
          <MetaDot color={colors.accent} />
          <Text style={styles.metaText}>Both of you</Text>
        </View>
      </View>
      <View style={styles.cantDoButton}>
        <Text style={styles.cantDoText}>Couldn't do it</Text>
      </View>
    </View>
  );
}

// Card 4 — Skipped (trash)
function SkippedCard() {
  return (
    <View
      style={[
        styles.card,
        {
          borderLeftColor: colors.lavender,
          backgroundColor: "#FDFBFF",
          opacity: 0.7,
        },
      ]}
    >
      <CheckCircle done={false} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.taskName, styles.taskNameDone]}>
          Take out trash
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>⏰ 9:00 PM · {PARTNER1.name}</Text>
        </View>
        <View style={styles.skipNote}>
          <Text style={styles.skipNoteText}>💌 Had late calls today</Text>
        </View>
      </View>
    </View>
  );
}

// ─── Main screen ──────────────────────────────────────────────────

export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <StickyHeader />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ProgressBanner />
        <StreakBadge />

        <Text style={styles.sectionLabel}>TODAY'S TASKS</Text>

        <DoneCard />
        <RingingCard />
        <PendingCard />
        <SkippedCard />
      </ScrollView>

      {/* FAB */}
      <Pressable
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
        onPress={() => router.push("/modals/add-task")}
      >
        <Text style={styles.fabIcon}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Header
  header: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.divider,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatarStack: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.surface,
  },
  avatarSmallText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.surface,
  },
  coupleNames: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.primary,
  },
  nestLabel: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textTertiary,
  },
  dateDay: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textPrimary,
  },
  dateDate: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textTertiary,
  },

  // Scroll
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: 100,
  },

  // Progress banner
  banner: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: 14,
    overflow: "hidden",
  },
  bannerLeaf: {
    position: "absolute",
    right: 16,
    top: 16,
    fontSize: 52,
    opacity: 0.15,
  },
  bannerGreeting: {
    fontFamily: fonts.bodyMedium,
    fontSize: 18,
    color: colors.surface,
    marginBottom: 2,
  },
  bannerSub: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.surface,
    opacity: 0.85,
    marginBottom: 12,
  },
  progressTrack: {
    height: 5,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.25)",
    marginBottom: 4,
  },
  progressFill: {
    height: 5,
    borderRadius: 100,
    backgroundColor: colors.surface,
  },
  progressLabel: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.surface,
    opacity: 0.85,
    marginTop: 4,
  },

  // Streak
  streak: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.accentLight,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  streakText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  streakHint: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textTertiary,
  },

  // Section label
  sectionLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.textTertiary,
    letterSpacing: 0.8,
    marginBottom: 10,
  },

  // Cards (shared)
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderLeftWidth: 3,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    shadowColor: "#3D2B26",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  checkMark: {
    color: colors.surface,
    fontSize: 13,
    fontFamily: fonts.bodyMedium,
  },
  taskName: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.textPrimary,
  },
  taskNameDone: {
    color: colors.textTertiary,
    textDecorationLine: "line-through",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 3,
  },
  metaText: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textTertiary,
  },

  // Card 1 — camera badge
  cameraBadge: {
    width: 28,
    height: 28,
    borderRadius: 7,
    backgroundColor: colors.primaryPale,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },

  // Card 2 — "Now!" badge
  nowBadge: {
    position: "absolute",
    top: -7,
    right: 8,
    backgroundColor: colors.accent,
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  nowBadgeText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 9,
    color: colors.surface,
  },

  // Card 3 — "Couldn't do it" button
  cantDoButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 6,
  },
  cantDoText: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textTertiary,
  },

  // Card 4 — skip note
  skipNote: {
    backgroundColor: colors.lavenderLight,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 5,
    alignSelf: "flex-start",
  },
  skipNoteText: {
    fontFamily: fonts.body,
    fontSize: 11,
    fontStyle: "italic",
    color: colors.lavender,
  },

  // FAB
  fab: {
    position: "absolute",
    bottom: 80,
    right: 16,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  fabPressed: {
    backgroundColor: colors.primaryDeep,
    transform: [{ scale: 0.94 }],
  },
  fabIcon: {
    fontSize: 28,
    color: colors.surface,
    lineHeight: 34,
    textAlign: "center",
  },
});
