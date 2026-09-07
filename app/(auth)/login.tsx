import { useState } from "react";
import {
  Alert,
  Pressable,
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
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hidden, setHidden] = useState(true);
  const submit = async () => {
    try {
      const data = await request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      await AsyncStorage.setItem("accessToken", data.accessToken);
      router.replace("/home");
    } catch (e) {
      Alert.alert(
        "Tidak dapat masuk",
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
      <View style={s.content}>
        <Text style={s.eyebrow}>WELCOME BACK</Text>
        <Text style={s.title}>Kembali ke{`\n`}tubuh yang lebih nyaman.</Text>
        <Text style={s.sub}>
          Masuk untuk melanjutkan perjalanan postur Anda.
        </Text>
        <Text style={s.label}>EMAIL</Text>
        <TextInput
          style={s.input}
          placeholder="nama@email.com"
          placeholderTextColor="#98A4AF"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <Text style={s.label}>PASSWORD</Text>
        <View style={s.password}>
          <TextInput
            style={s.passInput}
            placeholder="Masukkan password"
            placeholderTextColor="#98A4AF"
            secureTextEntry={hidden}
            value={password}
            onChangeText={setPassword}
          />
          <Pressable onPress={() => setHidden(!hidden)}>
            <Ionicons
              name={hidden ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={colors.muted}
            />
          </Pressable>
        </View>
        <Pressable onPress={() => router.push("/forgot-password")}>
          <Text style={s.link}>Lupa password?</Text>
        </Pressable>
        <Pressable style={s.button} onPress={submit}>
          <Text style={s.buttonText}>Masuk ke Ergo AI</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </Pressable>
        <Pressable onPress={() => router.replace("/register")}>
          <Text style={s.footer}>
            Belum punya akun? <Text style={s.link}>Buat akun</Text>
          </Text>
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
  content: { flex: 1, paddingHorizontal: 27, paddingTop: 38 },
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
  sub: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.muted,
    marginTop: 12,
    marginBottom: 34,
  },
  label: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
    color: colors.muted,
    marginBottom: 7,
    marginTop: 13,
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
  password: {
    height: 55,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 15,
    alignItems: "center",
    flexDirection: "row",
  },
  passInput: { flex: 1, color: colors.ink },
  link: { fontSize: 13, fontWeight: "800", color: colors.brand },
  button: {
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    flexDirection: "row",
    marginTop: 28,
  },
  buttonText: { fontSize: 15, fontWeight: "900", color: "#fff" },
  footer: {
    textAlign: "center",
    fontSize: 13,
    color: colors.muted,
    marginTop: 22,
  },
});
