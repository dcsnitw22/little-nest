import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="setup-profile" options={{ headerShown: true }} />
      <Stack.Screen name="invite-partner" options={{ headerShown: true }} />
      <Stack.Screen name="partner-joined" options={{ headerShown: false }} />
    </Stack>
  );
}
