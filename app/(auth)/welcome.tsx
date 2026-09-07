import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Welcome() {
  return (
    <SafeAreaView style={s.page} edges={["top"]}>
      <View style={s.logo}>
        <Text style={s.logoText}>E</Text>
      </View>
      <Text style={s.brand}>Ergo AI</Text>
      <Text style={s.tagline}>Better posture,{`\n`}better you.</Text>
      <Text style={s.copy}>
        Asisten ergonomi pribadi untuk membantu Anda membangun kebiasaan kerja
        yang lebih sehat.
      </Text>
      <Pressable style={s.primary} onPress={() => router.push("/register")}>
        <Text style={s.primaryText}>Buat akun</Text>
      </Pressable>
      <Pressable style={s.secondary} onPress={() => router.push("/login")}>
        <Text style={s.secondaryText}>Masuk</Text>
      </Pressable>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
    backgroundColor: "#f8fcfc",
  },
  logo: {
    width: 92,
    height: 92,
    borderRadius: 32,
    backgroundColor: "#008c88",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: { fontSize: 42, color: "#fff", fontWeight: "900" },
  brand: { fontSize: 27, fontWeight: "900", color: "#10213b", marginTop: 18 },
  tagline: {
    fontSize: 34,
    textAlign: "center",
    fontWeight: "900",
    color: "#10213b",
    marginTop: 24,
  },
  copy: {
    textAlign: "center",
    lineHeight: 22,
    color: "#607082",
    marginTop: 16,
    marginBottom: 38,
  },
  primary: {
    backgroundColor: "#008c88",
    borderRadius: 14,
    padding: 17,
    width: "100%",
    alignItems: "center",
  },
  primaryText: { color: "#fff", fontWeight: "800" },
  secondary: { padding: 18 },
  secondaryText: { color: "#008c88", fontWeight: "800" },
});
