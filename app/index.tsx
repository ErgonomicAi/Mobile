import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { hasSession } from "../lib/session";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  useEffect(() => {
    const timer = setTimeout(
      async () => router.replace((await hasSession()) ? "/home" : "/welcome"),
      900,
    );
    return () => clearTimeout(timer);
  }, []);
  return (
    <SafeAreaView style={s.page} edges={["top"]}>
      <View style={s.logo} />
      <ActivityIndicator color="#008c88" />
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fcfc",
  },
  logo: {
    width: 86,
    height: 86,
    borderRadius: 28,
    backgroundColor: "#008c88",
    marginBottom: 24,
  },
});
