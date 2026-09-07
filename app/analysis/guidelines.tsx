import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { Screen } from "../../ui/Screen";
import { AppHeader } from "../../ui/AppHeader";
export default function Guidelines() {
  return (
    <Screen scroll>
      <AppHeader title="Sebelum mulai" subtitle="Panduan pengambilan foto" />
      <Text style={s.title}>Sebelum mulai</Text>
      <Text style={s.copy}>
        Foto yang baik membantu analisis menjadi lebih konsisten.
      </Text>
      {[
        "Gunakan pencahayaan yang cukup terang",
        "Pilih latar yang bersih dan tidak ramai",
        "Pastikan seluruh tubuh terlihat",
        "Berdiri atau duduk secara alami",
        "Gunakan pakaian yang mengikuti bentuk tubuh",
      ].map((x, i) => (
        <View style={s.row} key={x}>
          <Text style={s.num}>{i + 1}</Text>
          <Text style={s.rowText}>{x}</Text>
        </View>
      ))}
      <Pressable
        style={s.button}
        onPress={() => router.push("/analysis/upload")}
      >
        <Text style={s.buttonText}>Lihat posisi dan unggah foto</Text>
      </Pressable>
    </Screen>
  );
}
const s = StyleSheet.create({
  title: { fontSize: 30, fontWeight: "900", color: "#10213b" },
  copy: { color: "#667589", marginTop: 8, marginBottom: 22, lineHeight: 21 },
  row: {
    backgroundColor: "#fff",
    padding: 17,
    borderRadius: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  num: { color: "#008c88", fontWeight: "900", fontSize: 18, width: 30 },
  rowText: { fontWeight: "700", color: "#23384b", flex: 1 },
  button: {
    backgroundColor: "#008c88",
    borderRadius: 14,
    padding: 17,
    alignItems: "center",
    marginTop: "auto",
  },
  buttonText: { color: "#fff", fontWeight: "900" },
});
