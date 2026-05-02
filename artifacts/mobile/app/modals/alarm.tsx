import React, { useEffect, useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { colors, fonts, radius } from "@/lib/theme";

function RingingBell() {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const swing = Animated.loop(
      Animated.sequence([
        Animated.timing(rotation, {
          toValue: 1,
          duration: 200,
          useNativeDriver: false,
        }),
        Animated.timing(rotation, {
          toValue: -1,
          duration: 200,
          useNativeDriver: false,
        }),
        Animated.timing(rotation, {
          toValue: 0,
          duration: 200,
          useNativeDriver: false,
        }),
      ])
    );
    swing.start();
    return () => swing.stop();
  }, [rotation]);

  const rotate = rotation.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ["-10deg", "0deg", "10deg"],
  });

  return (
    <Animated.View
      style={[styles.bellCircle, { transform: [{ rotate }] }]}
    >
      <Text style={styles.bellEmoji}>🔔</Text>
    </Animated.View>
  );
}

export default function AlarmModal() {
  const router = useRouter();

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={() => router.back()} />

      <View style={styles.card}>
        {/* [1] Bell */}
        <RingingBell />

        {/* [2] Title */}
        <Text style={styles.title}>Task time!</Text>

        {/* [3] Task name */}
        <Text style={styles.taskName}>🍽️ Wash dishes</Text>

        {/* [4] Who line */}
        <Text style={styles.whoLine}>For Arjun · 7:30 PM 💕</Text>

        {/* [5] Buttons */}
        <View style={styles.buttonsRow}>
          <Pressable
            style={({ pressed }) => [
              styles.snoozeButton,
              pressed && { opacity: 0.75 },
            ]}
            onPress={() => router.back()}
          >
            <Text style={styles.snoozeText}>😴 5 min</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.doneButton,
              pressed && { opacity: 0.85 },
            ]}
            onPress={() => router.back()}
          >
            <Text style={styles.doneText}>✓ Done!</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(61,43,38,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 28,
    width: 300,
    alignItems: "center",
    shadowColor: "#3D2B26",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 32,
    elevation: 16,
  },
  bellCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.accentLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  bellEmoji: {
    fontSize: 28,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.primaryDeep,
    marginBottom: 4,
  },
  taskName: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: 4,
  },
  whoLine: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textTertiary,
    marginBottom: 24,
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },
  snoozeButton: {
    flex: 1,
    height: 46,
    borderRadius: radius.md,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.divider,
    alignItems: "center",
    justifyContent: "center",
  },
  snoozeText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  doneButton: {
    flex: 1,
    height: 46,
    borderRadius: radius.md,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  doneText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.surface,
  },
});
