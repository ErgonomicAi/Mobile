import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { PrimaryButton } from "../../ui/PrimaryButton";
import { Screen } from "../../ui/Screen";
import { colors, radius } from "../../ui/theme";

export default function Analyze() {
  return (
    <Screen scroll>
      <Text style={styles.eyebrow}>ANALISIS ERGONOMI</Text>
      <Text style={styles.title}>Mari cek postur kerja Anda.</Text>
      <Text style={styles.intro}>
        Ikuti panduan singkat, ambil empat foto, lalu biarkan Ergo AI menyusun
        insight yang bisa ditindaklanjuti.
      </Text>
      <View style={styles.illustration}>
        <View style={styles.circle}>
          <Ionicons name="scan-outline" size={64} color={colors.brand} />
        </View>
        <View style={styles.dotOne} />
        <View style={styles.dotTwo} />
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Yang perlu disiapkan</Text>
        {[
          ["phone-portrait-outline", "Ponsel atau kamera"],
          ["shirt-outline", "Pakaian yang memperlihatkan siluet"],
          ["sunny-outline", "Pencahayaan yang cukup"],
        ].map(([icon, label]) => (
          <View key={label} style={styles.row}>
            <Ionicons name={icon as any} color={colors.brand} size={20} />
            <Text style={styles.rowText}>{label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.note}>
        <Ionicons
          name="shield-checkmark-outline"
          size={19}
          color={colors.brand}
        />
        <Text style={styles.noteText}>
          Foto digunakan untuk analisis postur dan tersimpan pada akun Anda.
        </Text>
      </View>
      <PrimaryButton
        title="Lihat panduan & mulai"
        onPress={() => router.push("/analysis/guidelines")}
      />
      <Text style={styles.footer}>Biasanya selesai dalam 3–5 menit.</Text>
    </Screen>
  );
}
const styles = StyleSheet.create({
  eyebrow: {
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: colors.brand,
    marginTop: 5,
  },
  title: {
    fontSize: 29,
    lineHeight: 36,
    fontWeight: "800",
    color: colors.ink,
    marginTop: 7,
  },
  intro: { fontSize: 14, lineHeight: 21, color: colors.muted, marginTop: 10 },
  illustration: {
    height: 205,
    backgroundColor: colors.mint,
    borderRadius: radius.lg,
    marginVertical: 23,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  circle: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  dotOne: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#A9DDD8",
    left: 36,
    top: 38,
  },
  dotTwo: {
    position: "absolute",
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: "#A9DDD8",
    right: 42,
    bottom: 41,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.ink,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    gap: 11,
  },
  rowText: { fontSize: 14, color: colors.ink, fontWeight: "600" },
  note: {
    flexDirection: "row",
    gap: 9,
    backgroundColor: "#EDF8F6",
    borderRadius: radius.md,
    padding: 13,
    marginVertical: 19,
  },
  noteText: { flex: 1, color: colors.muted, fontSize: 12, lineHeight: 17 },
  footer: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 12,
  },
});
