import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import {
  AssessmentTemplate,
  getActiveTemplate,
  submitAnalysis,
} from "../../lib/api";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppHeader } from "../../ui/AppHeader";
const asset = (url?: string) =>
  url?.startsWith("http")
    ? url
    : url
      ? `${(process.env.EXPO_PUBLIC_API_URL ?? "").replace(/\/api$/, "")}${url}`
      : undefined;
export default function Upload() {
  const [template, setTemplate] = useState<AssessmentTemplate>();
  const [images, setImages] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    getActiveTemplate()
      .then(setTemplate)
      .catch((e) => Alert.alert("Template tidak tersedia", e.message));
  }, []);
  const pick = async (id: string) => {
    const p = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!p.granted)
      return Alert.alert(
        "Izin diperlukan",
        "Izinkan galeri agar Anda dapat memilih foto.",
      );
    const r = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
    });
    if (!r.canceled) setImages((v) => ({ ...v, [id]: r.assets[0].uri }));
  };
  const submit = async () => {
    if (!template) return;
    const missing = template.slots.filter((x) => x.required && !images[x.id]);
    if (missing.length)
      return Alert.alert(
        "Foto belum lengkap",
        `Lengkapi ${missing.length} foto wajib terlebih dahulu.`,
      );
    setSubmitting(true);
    try {
      const job = await submitAnalysis(template.id, images);
      router.replace(`/result/${job.id}`);
    } catch (e) {
      Alert.alert("Upload gagal", e instanceof Error ? e.message : "Coba lagi");
    } finally {
      setSubmitting(false);
    }
  };
  if (!template)
    return (
      <SafeAreaView style={s.center} edges={["top"]}>
        <ActivityIndicator color="#008c88" />
      </SafeAreaView>
    );
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <AppHeader
        title="Ambil foto postur"
        subtitle={`${Object.keys(images).length} dari ${template.slots.length} foto siap`}
      />
      <ScrollView contentContainerStyle={s.page}>
        <Text style={s.title}>Posisi foto</Text>
        <Text style={s.copy}>
          Lengkapi empat foto. Ketuk kartu untuk mengganti foto.
        </Text>
        {[...template.slots]
          .sort((a, b) => a.order - b.order)
          .map((slot) => (
            <View key={slot.id} style={s.card}>
              <Text style={s.step}>
                Foto {slot.order} dari {template.slots.length}
              </Text>
              <Text style={s.label}>{slot.label}</Text>
              <Text style={s.instruction}>{slot.instruction}</Text>
              {asset(slot.exampleImageUrl) && (
                <Image
                  source={{ uri: asset(slot.exampleImageUrl) }}
                  style={s.guide}
                />
              )}
              <Pressable style={s.photo} onPress={() => pick(slot.id)}>
                {images[slot.id] ? (
                  <Image source={{ uri: images[slot.id] }} style={s.preview} />
                ) : (
                  <Text style={s.photoText}>+ Pilih foto</Text>
                )}
              </Pressable>
            </View>
          ))}
        <Pressable
          disabled={submitting}
          style={[s.button, submitting && s.disabled]}
          onPress={submit}
        >
          <Text style={s.buttonText}>
            {submitting ? "Mengirim…" : "Review selesai & analisis"}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  page: { padding: 20, paddingBottom: 48, backgroundColor: "#f8fcfc" },
  center: { flex: 1, justifyContent: "center" },
  title: { fontSize: 29, fontWeight: "900", color: "#10213b" },
  copy: { color: "#667589", lineHeight: 21, marginTop: 8, marginBottom: 18 },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 16,
    marginBottom: 14,
  },
  step: { fontSize: 12, fontWeight: "900", color: "#008c88" },
  label: { fontSize: 18, fontWeight: "900", color: "#10213b", marginTop: 5 },
  instruction: { color: "#667589", marginTop: 5, lineHeight: 19 },
  guide: {
    width: "100%",
    height: 140,
    borderRadius: 10,
    resizeMode: "cover",
    marginTop: 12,
  },
  photo: {
    height: 150,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#75c5c1",
    borderRadius: 10,
    marginTop: 12,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  photoText: { color: "#008c88", fontWeight: "900" },
  preview: { height: "100%", width: "100%", resizeMode: "cover" },
  button: {
    backgroundColor: "#008c88",
    borderRadius: 14,
    padding: 18,
    alignItems: "center",
  },
  disabled: { opacity: 0.6 },
  buttonText: { color: "#fff", fontWeight: "900" },
});
