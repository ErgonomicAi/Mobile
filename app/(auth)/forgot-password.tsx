import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius } from "../../ui/theme";
export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  return (
    <SafeAreaView style={s.page} edges={["top"]}>
      <Pressable
        style={s.back}
        onPress={() =>
          router.canGoBack() ? router.back() : router.replace("/login")
        }
      >
        <Ionicons name="arrow-back" size={21} color={colors.ink} />
      </Pressable>
      <View style={s.content}>
        <View style={s.icon}>
          <Ionicons
            name={sent ? "mail-open-outline" : "key-outline"}
            size={34}
            color={colors.brand}
          />
        </View>
        <Text style={s.title}>
          {sent ? "Periksa inbox Anda." : "Lupa password?"}
        </Text>
        <Text style={s.sub}>
          {sent
            ? "Jika alamat terdaftar, instruksi reset password akan dikirimkan."
            : "Masukkan email akun Anda. Kami akan mengirim tautan untuk mengatur ulang password."}
        </Text>
        {!sent && (
          <TextInput
            style={s.input}
            placeholder="nama@email.com"
            placeholderTextColor="#98A4AF"
            autoCapitalize="none"
            keyboardType="email-address"
          />
        )}
        <Pressable
          style={s.button}
          onPress={() => (sent ? router.replace("/login") : setSent(true))}
        >
          <Text style={s.buttonText}>
            {sent ? "Kembali ke masuk" : "Kirim instruksi"}
          </Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.canvas },
  back: {
    height: 42,
    width: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.line,
    marginLeft: 22,
    marginTop: 12,
  },
  content: { flex: 1, padding: 28, paddingTop: 65 },
  icon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: colors.mint,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: -0.6,
    color: colors.ink,
    marginTop: 23,
  },
  sub: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.muted,
    marginTop: 11,
    marginBottom: 25,
  },
  input: {
    height: 55,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 15,
    color: colors.ink,
  },
  button: {
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    flexDirection: "row",
    marginTop: 20,
  },
  buttonText: { fontSize: 15, fontWeight: "900", color: "#fff" },
});
