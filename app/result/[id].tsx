import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { getAnalysis } from "../../lib/api";
import { AppHeader } from "../../ui/AppHeader";
import { ScoreRing } from "../../ui/ScoreRing";
import { colors, radius } from "../../ui/theme";
export default function Result() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [job, setJob] = useState<any>();
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const load = async () => {
      const n = await getAnalysis(id);
      setJob(n);
      if (["pending", "processing"].includes(n.status))
        t = setTimeout(load, 2000);
    };
    load();
    return () => clearTimeout(t);
  }, [id]);
  if (!job || ["pending", "processing"].includes(job.status))
    return (
      <SafeAreaView style={s.center} edges={["top"]}>
        <View style={s.processing}>
          <Ionicons name="sparkles" size={35} color={colors.brand} />
        </View>
        <Text style={s.waitTitle}>AI sedang membaca posturmu.</Text>
        <Text style={s.wait}>
          Kami menyusun insight ergonomi yang paling berarti untukmu.
        </Text>
        <ActivityIndicator color={colors.brand} style={{ marginTop: 22 }} />
      </SafeAreaView>
    );
  if (job.status === "failed")
    return (
      <SafeAreaView style={s.center} edges={["top"]}>
        <Text style={s.error}>Analisis gagal: {job.error}</Text>
      </SafeAreaView>
    );
  const r = job.result;
  return (
    <SafeAreaView style={s.root} edges={["top"]}>
      <AppHeader
        title="Hasil check-in"
        subtitle="Insight untuk setup Anda"
        action="share"
      />
      <ScrollView contentContainerStyle={s.page}>
        <View style={s.hero}>
          <ScoreRing score={r.score} size={135} />
          <View style={s.heroCopy}>
            <Text style={s.status}>POSTURE STATUS</Text>
            <Text style={s.statusTitle}>{r.status || "Hasil analisis"}</Text>
            <Text style={s.statusText}>
              Dengan beberapa penyesuaian kecil, setup Anda bisa terasa lebih
              nyaman.
            </Text>
          </View>
        </View>
        <Text style={s.label}>PRIORITAS ANDA</Text>
        {r.issues.length ? (
          r.issues.map((issue: any, index: number) => (
            <View style={s.issue} key={issue.code || index}>
              <View style={[s.issueIndex, index === 0 && s.issueHot]}>
                <Text style={s.issueIndexText}>0{index + 1}</Text>
              </View>
              <View style={s.issueCopy}>
                <Text style={s.issueTitle}>{issue.title}</Text>
                <Text style={s.severity}>
                  {issue.severity || "Perlu perhatian"}
                </Text>
                <Text style={s.copy}>{issue.recommendation}</Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={s.copy}>
            Tidak ada temuan yang didukung oleh capture aktif.
          </Text>
        )}
        <Text style={s.label}>REKOMENDASI</Text>
        {r.recommendations.map((text: string, index: number) => (
          <View key={index} style={s.recommendation}>
            <Ionicons name="checkmark-circle" size={20} color={colors.brand} />
            <Text style={s.recText}>{text}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.canvas },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    backgroundColor: colors.canvas,
  },
  processing: {
    width: 80,
    height: 80,
    borderRadius: 28,
    backgroundColor: colors.mint,
    alignItems: "center",
    justifyContent: "center",
  },
  waitTitle: {
    fontSize: 21,
    fontWeight: "900",
    color: colors.ink,
    marginTop: 20,
  },
  wait: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.muted,
    textAlign: "center",
    marginTop: 8,
  },
  error: { color: colors.danger, textAlign: "center" },
  page: { padding: 20, paddingBottom: 38 },
  hero: {
    minHeight: 180,
    padding: 20,
    borderRadius: radius.lg,
    backgroundColor: "#E4F5F1",
    alignItems: "center",
    flexDirection: "row",
    gap: 18,
  },
  heroCopy: { flex: 1 },
  status: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
    color: colors.brand,
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: colors.ink,
    marginTop: 6,
  },
  statusText: { fontSize: 12, lineHeight: 17, color: "#48625F", marginTop: 7 },
  label: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
    color: colors.muted,
    marginTop: 27,
    marginBottom: 9,
  },
  issue: {
    borderRadius: radius.lg,
    padding: 15,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: 10,
    flexDirection: "row",
  },
  issueIndex: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#FFF1DB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  issueHot: { backgroundColor: "#FFE7E7" },
  issueIndexText: { fontSize: 12, fontWeight: "900", color: colors.amber },
  issueCopy: { flex: 1 },
  issueTitle: { fontSize: 14, fontWeight: "800", color: colors.ink },
  severity: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.7,
    color: colors.amber,
    marginTop: 3,
  },
  copy: { fontSize: 12, lineHeight: 18, color: colors.muted, marginTop: 6 },
  recommendation: {
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 14,
    flexDirection: "row",
    gap: 10,
    marginBottom: 8,
  },
  recText: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.ink,
    flex: 1,
    fontWeight: "600",
  },
});
