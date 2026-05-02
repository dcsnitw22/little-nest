import React from "react";
import { SafeAreaView, StyleSheet, Text } from "react-native";
import { colors, fonts } from "@/lib/theme";

export default function AddScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Add Task</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: "center", justifyContent: "center" },
  text: { fontFamily: fonts.body, fontSize: 16, color: colors.textSecondary },
});
