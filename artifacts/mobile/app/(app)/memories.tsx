import React from "react";
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { colors, fonts, radius, shadow, spacing } from "@/lib/theme";

// ─── Hardcoded data ───────────────────────────────────────────────

type Memory = {
  id: string;
  emoji: string;
  bgColor: string;
  title: string;
  date: string;
  note: string;
};

const MEMORIES: Memory[] = [
  {
    id: "1",
    emoji: "☕",
    bgColor: "#F5D5D5",
    title: "His first chai",
    date: "Apr 25",
    note: "Too sweet but he finished it",
  },
  {
    id: "2",
    emoji: "🌿",
    bgColor: "#D4E8D0",
    title: "First picnic",
    date: "Apr 18",
    note: "It rained and we ran",
  },
  {
    id: "3",
    emoji: "🍝",
    bgColor: "#FDE8D0",
    title: "Pasta night",
    date: "Apr 10",
    note: "Terrible. Made again.",
  },
];

// ─── Sub-components ───────────────────────────────────────────────

function AddMemoryCard() {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.addCard,
        pressed && { opacity: 0.7 },
      ]}
      onPress={() => console.log("Add memory pressed")}
    >
      <Text style={styles.addPlus}>+</Text>
      <Text style={styles.addLabel}>New memory</Text>
    </Pressable>
  );
}

function MemoryCard({ item }: { item: Memory }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.memoryCard,
        pressed && { opacity: 0.85 },
      ]}
      onPress={() => console.log("Memory pressed:", item.title)}
    >
      {/* Photo area */}
      <View style={[styles.photoArea, { backgroundColor: item.bgColor }]}>
        <Text style={styles.photoEmoji}>{item.emoji}</Text>
      </View>

      {/* Info */}
      <View style={styles.infoArea}>
        <Text style={styles.memoryTitle}>{item.title}</Text>
        <Text style={styles.memoryDate}>{item.date}</Text>
        <Text style={styles.memoryNote} numberOfLines={1}>
          {item.note}
        </Text>
      </View>
    </Pressable>
  );
}

// ─── Main screen ──────────────────────────────────────────────────

type ListItem = { type: "add" } | { type: "memory"; data: Memory };

const LIST_DATA: ListItem[] = [
  { type: "add" },
  ...MEMORIES.map((m) => ({ type: "memory" as const, data: m })),
];

export default function MemoriesScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Memories</Text>
        <Text style={styles.headerCount}>23 saved ✦</Text>
      </View>

      {/* Grid */}
      <FlatList
        data={LIST_DATA}
        numColumns={2}
        keyExtractor={(item, index) =>
          item.type === "add" ? "add" : (item as { type: "memory"; data: Memory }).data.id
        }
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          if (item.type === "add") return <AddMemoryCard />;
          return <MemoryCard item={(item as { type: "memory"; data: Memory }).data} />;
        }}
      />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerTitle: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.textPrimary,
  },
  headerCount: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.primary,
  },
  listContent: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 100,
  },
  columnWrapper: {
    gap: 10,
    marginBottom: 10,
  },

  // Add card
  addCard: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderStyle: "dashed",
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  addPlus: {
    fontSize: 28,
    color: colors.primary,
  },
  addLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.primary,
  },

  // Memory card
  memoryCard: {
    flex: 1,
    borderRadius: radius.md,
    overflow: "hidden",
    backgroundColor: colors.surface,
    ...shadow,
  },
  photoArea: {
    height: 90,
    alignItems: "center",
    justifyContent: "center",
  },
  photoEmoji: {
    fontSize: 32,
  },
  infoArea: {
    padding: 8,
    paddingHorizontal: 10,
  },
  memoryTitle: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.textPrimary,
  },
  memoryDate: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.textTertiary,
    marginTop: 1,
  },
  memoryNote: {
    fontFamily: fonts.body,
    fontSize: 10,
    color: colors.textTertiary,
    fontStyle: "italic",
    marginTop: 1,
  },
});
