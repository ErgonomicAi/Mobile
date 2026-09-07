import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { request } from "../../lib/api";
import { colors, radius } from "../../ui/theme";
export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const fields: [string, string, (v: string) => void, boolean][] = [
    ["Nama lengkap", name, setName, false],
    ["Email", email, setEmail, false],
    ["Password", password, setPassword, true],
    ["Konfirmasi password", confirm, setConfirm, true],
  ];
  const submit = async () => {
    if (password !== confirm)
      return Alert.alert("Password tidak sama", "Ulangi konfirmasi password.");
    try {
      const d = await request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password, termsVersion: "1.0" }),
      });
      await AsyncStorage.setItem("accessToken", d.accessToken);
      router.replace("/home");
    } catch (e) {
      Alert.alert(
        "Pendaftaran gagal",
        e instanceof Error ? e.message : "Coba lagi",
      );
    }
  };
  return (
    <SafeAreaView style={s.page} edges={["top"]}>
      <Pressable
        style={s.back}
        onPress={() =>
          router.canGoBack() ? router.back() : router.replace("/welcome")
        }
      >
        <Ionicons name="arrow-back" size={21} color={colors.ink} />
      </Pressable>
      <ScrollView
        contentContainerStyle={s.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={s.eyebrow}>GET STARTED</Text>
        <Text style={s.title}>Buat ruang{`\n`}nyamanmu sendiri.</Text>
        <Text style={s.sub}>Mulai dengan beberapa detail sederhana.</Text>
        {fields.map(([label, value, setter, secure]) => (
          <View key={label}>
            <Text style={s.label}>{label}</Text>
            <TextInput
              style={s.input}
              placeholder={label}
              placeholderTextColor="#98A4AF"
              autoCapitalize="none"
              secureTextEntry={secure}
              value={value}
              onChangeText={setter}
            />
          </View>
        ))}
        <Text style={s.terms}>
          Dengan membuat akun, Anda menyetujui S&K serta penyimpanan foto untuk
          analisis postur.
        </Text>
        <Pressable style={s.button} onPress={submit}>
          <Text style={s.buttonText}>Buat akun</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
        <Pressable onPress={() => router.replace("/login")}>
          <Text style={s.footer}>
            Sudah punya akun? <Text style={s.link}>Masuk</Text>
          </Text>
        </Pressable>
      </ScrollView>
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
  content: { padding: 27, paddingTop: 28, paddingBottom: 40 },
  eyebrow: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: colors.brand,
  },
  title: {
    fontSize: 31,
    lineHeight: 37,
    fontWeight: "900",
    letterSpacing: -0.6,
    color: colors.ink,
    marginTop: 8,
  },
  sub: { fontSize: 14, color: colors.muted, marginTop: 12, marginBottom: 18 },
  label: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
    color: colors.muted,
    marginTop: 13,
    marginBottom: 7,
  },
  input: {
    height: 54,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 15,
    color: colors.ink,
  },
  terms: { fontSize: 11, lineHeight: 17, color: colors.muted, marginTop: 17 },
  button: {
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    flexDirection: "row",
    marginTop: 21,
  },
  buttonText: { fontSize: 15, fontWeight: "900", color: "#fff" },
  footer: {
    textAlign: "center",
    fontSize: 13,
    color: colors.muted,
    marginTop: 22,
  },
  link: { fontWeight: "800", color: colors.brand },
});
