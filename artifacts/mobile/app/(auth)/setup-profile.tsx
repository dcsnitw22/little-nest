import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Stack, useRouter } from "expo-router";
import { colors, fonts, radius, shadow, spacing } from "@/lib/theme";

const PALETTE = [
  { id: "rose", hex: "#C97B7B" },
  { id: "gold", hex: "#D4A853" },
  { id: "sage", hex: "#7DA874" },
  { id: "blue", hex: "#7B96C9" },
  { id: "lavender", hex: "#B09EDC" },
];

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
        Set up your nest
      </Text>
      <Text
        style={{
          fontFamily: fonts.body,
          fontSize: 12,
          color: colors.textTertiary,
          marginTop: 1,
        }}
      >
        Step 1 of 2
      </Text>
    </View>
  );
}

export default function SetupProfileScreen() {
  const [name, setName] = useState("");
  const [selectedColor, setSelectedColor] = useState("gold");
  const [nameFocused, setNameFocused] = useState(false);
  const router = useRouter();

  const isEnabled = name.trim().length >= 2;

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
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.gap} />

        {/* Name field */}
        <View style={styles.card}>
          <Text style={styles.fieldLabel}>YOUR NAME</Text>
          <TextInput
            style={[
              styles.nameInput,
              nameFocused && styles.nameInputFocused,
            ]}
            value={name}
            onChangeText={setName}
            onFocus={() => setNameFocused(true)}
            onBlur={() => setNameFocused(false)}
            placeholder="e.g. Arjun"
            placeholderTextColor={colors.textTertiary}
            autoCapitalize="words"
            autoCorrect={false}
          />
        </View>

        {/* Colour picker */}
        <View style={[styles.card, { marginBottom: spacing.xxl }]}>
          <Text style={styles.fieldLabel}>YOUR COLOUR</Text>
          <View style={styles.dotsRow}>
            {PALETTE.map((p) => {
              const isSelected = selectedColor === p.id;
              return (
                <Pressable
                  key={p.id}
                  onPress={() => setSelectedColor(p.id)}
                  style={[
                    styles.dotWrapper,
                    isSelected && {
                      borderWidth: 2.5,
                      borderColor: p.hex,
                      borderRadius: 21,
                      padding: 3,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.dot,
                      { backgroundColor: p.hex },
                      isSelected && styles.dotSelected,
                    ]}
                  />
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Continue button */}
        <Pressable
          style={[styles.button, !isEnabled && styles.buttonDisabled]}
          disabled={!isEnabled}
          onPress={() => router.push("/(auth)/invite-partner")}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 40,
  },
  gap: {
    height: spacing.xl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.divider,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadow,
  },
  fieldLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.textTertiary,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  nameInput: {
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.textPrimary,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.divider,
    paddingBottom: spacing.sm,
  },
  nameInputFocused: {
    borderBottomColor: colors.primary,
  },
  dotsRow: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center",
  },
  dotWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  dotSelected: {
    transform: [{ scale: 1.1 }],
  },
  button: {
    width: "100%",
    height: 52,
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    ...shadow,
  },
  buttonDisabled: {
    opacity: 0.45,
  },
  buttonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.surface,
    textAlign: "center",
  },
});
