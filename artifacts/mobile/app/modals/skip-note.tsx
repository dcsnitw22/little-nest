import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { colors, fonts, radius } from "@/lib/theme";

const MAX_CHARS = 200;

export default function SkipNoteModal() {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [focused, setFocused] = useState(false);

  const handleChange = (text: string) => {
    if (text.length <= MAX_CHARS) setNote(text);
  };

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={() => router.back()} />

      <View style={styles.sheet}>
        {/* [1] Drag handle */}
        <View style={styles.dragHandle} />

        {/* [2] Rain emoji */}
        <Text style={styles.rainEmoji}>🌧️</Text>

        {/* [3] Title */}
        <Text style={styles.title}>Couldn't do it?</Text>

        {/* [4] Subtitle */}
        <Text style={styles.subtitle}>
          Leave Priya a gentle note — no pressure 🌿
        </Text>

        {/* [5] Text area */}
        <TextInput
          style={[styles.textArea, focused && styles.textAreaFocused]}
          value={note}
          onChangeText={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="e.g. Had a late call, will do it first thing tomorrow..."
          placeholderTextColor={colors.textTertiary}
          multiline
          textAlignVertical="top"
          maxLength={MAX_CHARS}
        />

        {/* [6] Character counter */}
        <Text style={styles.counter}>{note.length} / {MAX_CHARS}</Text>

        {/* [7] Buttons */}
        <View style={styles.buttonsRow}>
          <Pressable
            style={({ pressed }) => [
              styles.skipButton,
              pressed && { opacity: 0.7 },
            ]}
            onPress={() => router.back()}
          >
            <Text style={styles.skipText}>Skip silently</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.sendButton,
              pressed && { opacity: 0.85 },
            ]}
            onPress={() => {
              console.log("Send note:", note);
              router.back();
            }}
          >
            <Text style={styles.sendText}>Send note 💌</Text>
          </Pressable>
        </View>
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
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E0D5D0",
    alignSelf: "center",
    marginBottom: 16,
  },
  rainEmoji: {
    fontSize: 32,
    textAlign: "center",
    marginBottom: 8,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textTertiary,
    textAlign: "center",
    marginBottom: 16,
  },
  textArea: {
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.divider,
    borderRadius: radius.md,
    padding: 14,
    height: 100,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  textAreaFocused: {
    borderColor: colors.primary,
  },
  counter: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textTertiary,
    textAlign: "right",
    marginTop: 4,
    marginBottom: 16,
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 10,
  },
  skipButton: {
    flex: 1,
    height: 46,
    borderRadius: radius.pill,
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.divider,
    alignItems: "center",
    justifyContent: "center",
  },
  skipText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textTertiary,
  },
  sendButton: {
    flex: 1,
    height: 46,
    borderRadius: radius.pill,
    backgroundColor: colors.lavender,
    alignItems: "center",
    justifyContent: "center",
  },
  sendText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.surface,
  },
});
