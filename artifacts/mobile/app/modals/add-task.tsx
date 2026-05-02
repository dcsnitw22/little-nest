import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { colors, fonts, radius, spacing } from "@/lib/theme";

const EMOJIS = ["🍽️", "🧹", "🛁", "🧺", "🛒", "💊", "🌱", "📚", "🐾", "💌"];
const REPEAT_OPTIONS = ["Once", "Daily", "Weekly", "Custom"];
const ASSIGNEES = ["Arjun", "Priya", "Both"];

const LABEL_STYLE = {
  fontFamily: fonts.bodyMedium,
  fontSize: 11,
  color: colors.textTertiary,
  letterSpacing: 0.8,
  marginBottom: spacing.sm,
} as const;

export default function AddTaskModal() {
  const router = useRouter();
  const [selectedEmoji, setSelectedEmoji] = useState(EMOJIS[0]);
  const [taskName, setTaskName] = useState("");
  const [nameFocused, setNameFocused] = useState(false);
  const [selectedRepeat, setSelectedRepeat] = useState("Once");
  const [selectedAssignee, setSelectedAssignee] = useState("Arjun");

  const canAdd = taskName.trim().length > 0;

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={() => router.back()} />

      <View style={styles.sheet}>
        {/* Drag handle */}
        <View style={styles.dragHandle} />

        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>New task</Text>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          {/* [3] Emoji picker */}
          <Text style={LABEL_STYLE}>PICK AN ICON</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 14 }}
            contentContainerStyle={{ gap: 6 }}
          >
            {EMOJIS.map((emoji) => {
              const isSelected = selectedEmoji === emoji;
              return (
                <Pressable
                  key={emoji}
                  onPress={() => setSelectedEmoji(emoji)}
                  style={[
                    styles.emojiButton,
                    isSelected && styles.emojiButtonSelected,
                  ]}
                >
                  <Text style={{ fontSize: 18 }}>{emoji}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* [4] Task name */}
          <Text style={LABEL_STYLE}>TASK NAME</Text>
          <TextInput
            style={[
              styles.nameInput,
              nameFocused && styles.nameInputFocused,
            ]}
            value={taskName}
            onChangeText={setTaskName}
            onFocus={() => setNameFocused(true)}
            onBlur={() => setNameFocused(false)}
            placeholder="Wash the dishes..."
            placeholderTextColor={colors.textTertiary}
          />

          {/* [5] Time + Assignee row */}
          <View style={styles.twoCol}>
            <View style={{ flex: 1 }}>
              <Text style={LABEL_STYLE}>TIME ⏰</Text>
              <Pressable style={styles.fieldPressable}>
                <Text style={styles.fieldValue}>7:30 PM</Text>
              </Pressable>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={LABEL_STYLE}>ASSIGNED TO</Text>
              <Pressable style={styles.fieldPressable}>
                <Text style={styles.fieldValue}>{selectedAssignee} ▾</Text>
              </Pressable>
            </View>
          </View>

          {/* [6] Repeat chips */}
          <Text style={[LABEL_STYLE, { marginTop: 14, marginBottom: 8 }]}>REPEAT</Text>
          <View style={styles.chipsRow}>
            {REPEAT_OPTIONS.map((option) => {
              const isSelected = selectedRepeat === option;
              return (
                <Pressable
                  key={option}
                  onPress={() => setSelectedRepeat(option)}
                  style={[
                    styles.chip,
                    isSelected && styles.chipSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      isSelected && styles.chipTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* [7] Add button */}
          <Pressable
            style={[styles.addButton, !canAdd && { opacity: 0.4 }]}
            disabled={!canAdd}
            onPress={() => {
              console.log("Add task:", taskName);
              router.back();
            }}
          >
            <Text style={styles.addButtonText}>Add task 🌸</Text>
          </Pressable>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(61,43,38,0.45)",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: "90%",
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E0D5D0",
    alignSelf: "center",
    marginTop: 12,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerTitle: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.textPrimary,
  },
  cancelText: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.primary,
  },
  emojiButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.divider,
    alignItems: "center",
    justifyContent: "center",
  },
  emojiButtonSelected: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  nameInput: {
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.divider,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.textPrimary,
    marginBottom: 14,
  },
  nameInputFocused: {
    borderColor: colors.primary,
  },
  twoCol: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 0,
  },
  fieldPressable: {
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.divider,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  fieldValue: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  chipSelected: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  chipText: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textSecondary,
  },
  chipTextSelected: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.primaryDeep,
  },
  addButton: {
    width: "100%",
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.surface,
  },
});
