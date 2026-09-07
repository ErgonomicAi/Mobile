import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { getHistory } from "../lib/api";
import { AppHeader } from "../ui/AppHeader";
import { Screen } from "../ui/Screen";
import { colors, radius } from "../ui/theme";
export default function History() {
  const [jobs, setJobs] = useState<any[]>();
  useEffect(() => {
    getHistory()
      .then(setJobs)
      .catch(() => setJobs([]));
  }, []);
  if (!jobs)
    return (
      <Screen style={s.center}>
        <ActivityIndicator color={colors.brand} />
      </Screen>
    );
  return (
    <Screen scroll style={s.root}>
      <AppHeader title="Perjalanan postur" subtitle="Semua check-in Anda" />
      <View style={s.body}>
        <View style={s.intro}>
          <Text style={s.eyebrow}>HISTORY</Text>
          <Text style={s.title}>Setiap check-in{`\n`}adalah kemajuan.</Text>
        </View>
        {jobs.length ? (
          jobs.map((job, index) => (
            <Pressable
              key={job.id}
              style={s.item}
              onPress={() => router.push(`/result/${job.id}`)}
            >
              <View style={s.timeline}>
                <View
                  style={[s.dot, job.status === "completed" && s.dotDone]}
                />
                {index < jobs.length - 1 && <View style={s.line} />}
              </View>
              <View style={s.card}>
                <View>
                  <Text style={s.date}>
                    {new Date(job.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </Text>
                  <Text style={s.status}>
                    {job.status === "completed"
                      ? job.result?.status || "Selesai dianalisis"
                      : "Sedang dianalisis"}
                  </Text>
                </View>
                <View style={s.score}>
                  <Text style={s.scoreValue}>{job.result?.score ?? "…"}</Text>
                  <Text style={s.scoreLabel}>/100</Text>
                </View>
                <Ionicons name="chevron-forward" size={17} color="#95A4AC" />
              </View>
            </Pressable>
          ))
        ) : (
          <View style={s.empty}>
            <Ionicons name="sparkles-outline" size={32} color={colors.brand} />
            <Text style={s.emptyTitle}>Belum ada perjalanan.</Text>
            <Text style={s.emptyText}>
              Check-in pertama akan menjadi titik awal progress Anda.
            </Text>
            <Pressable
              style={s.emptyCta}
              onPress={() => router.replace("/analyze")}
            >
              <Text style={s.emptyCtaText}>Mulai analisis</Text>
            </Pressable>
          </View>
        )}
      </View>
    </Screen>
  );
}
const s = StyleSheet.create({
  root: { padding: 0 },
  center: { justifyContent: "center", alignItems: "center" },
  body: { paddingHorizontal: 20, paddingBottom: 30 },
  intro: { marginTop: 14, marginBottom: 23 },
  eyebrow: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: colors.brand,
  },
  title: {
    fontSize: 27,
    lineHeight: 33,
    fontWeight: "900",
    letterSpacing: -0.5,
    color: colors.ink,
    marginTop: 6,
  },
  item: { flexDirection: "row", minHeight: 89 },
  timeline: { width: 23, alignItems: "center" },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 20,
    backgroundColor: "#D2DADD",
  },
  dotDone: { backgroundColor: colors.brand },
  line: {
    position: "absolute",
    width: 2,
    top: 35,
    bottom: -4,
    backgroundColor: "#DDE6E6",
  },
  card: {
    flex: 1,
    minHeight: 75,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 15,
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 13,
  },
  date: { fontSize: 13, fontWeight: "800", color: colors.ink },
  status: {
    fontSize: 11,
    color: colors.brand,
    fontWeight: "700",
    marginTop: 5,
  },
  score: { marginLeft: "auto", alignItems: "flex-end", marginRight: 12 },
  scoreValue: { fontSize: 24, fontWeight: "900", color: colors.brandDark },
  scoreLabel: { fontSize: 9, color: colors.muted, marginTop: -3 },
  empty: {
    padding: 28,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.line,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.ink,
    marginTop: 12,
  },
  emptyText: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.muted,
    textAlign: "center",
    marginTop: 6,
  },
  emptyCta: {
    marginTop: 17,
    backgroundColor: colors.brand,
    borderRadius: 999,
    paddingHorizontal: 17,
    paddingVertical: 11,
  },
  emptyCtaText: { color: "#fff", fontSize: 12, fontWeight: "900" },
});
