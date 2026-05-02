import { Stack } from "expo-router";

export default function ModalsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, presentation: "transparentModal" }}>
      <Stack.Screen name="add-task" />
      <Stack.Screen name="alarm" />
      <Stack.Screen name="skip-note" />
      <Stack.Screen name="paywall" options={{ presentation: "card" }} />
    </Stack>
  );
}
