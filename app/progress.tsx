import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getSummary } from "../lib/api";
import { AppHeader } from "../ui/AppHeader";
import { ScoreRing } from "../ui/ScoreRing";
import { Screen } from "../ui/Screen";
import { colors, radius } from "../ui/theme";
export default function Progress() {
  const [data, setData] = useState<any>();
  useEffect(() => {
    getSummary()
      .then(setData)
      .catch(() => {});
  }, []);
  if (!data)
    return (
      <Screen style={s.center}>
        <ActivityIndicator color={colors.brand} />
      </Screen>
    );
  return (
    <Screen scroll style={s.root}>
      <AppHeader title="Progress Anda" subtitle="Kebiasaan dibangun perlahan" />
      <View style={s.body}>
        <Text style={s.kicker}>POSTURE PORTRAIT</Text>
        <Text style={s.title}>Konsisten sedikit,{`\n`}berdampak besar.</Text>
        <View style={s.hero}>
          <ScoreRing score={data.averageScore} size={137} />
          <View style={s.heroCopy}>
            <Text style={s.heroTitle}>Rata-rata postur Anda</Text>
            <Text style={s.heroText}>
              {data.averageScore
                ? "Terus pertahankan—tubuh Anda mengenali kebiasaan baik."
                : "Lakukan check-in untuk melihat cerita progress Anda."}
            </Text>
          </View>
        </View>
        <Text style={s.label}>AKTIVITAS</Text>
        <View style={s.metrics}>
          <View style={s.metric}>
            <View style={s.metricIcon}>
              <Ionicons name="scan-outline" size={19} color={colors.brand} />
            </View>
            <Text style={s.metricValue}>{data.totalAnalyses}</Text>
            <Text style={s.metricLabel}>total check-in</Text>
          </View>
          <View style={s.metric}>
            <View style={s.metricIcon}>
              <Ionicons
                name="calendar-outline"
                size={19}
                color={colors.brand}
              />
            </View>
            <Text style={s.metricValue}>{data.thisMonth}</Text>
            <Text style={s.metricLabel}>bulan ini</Text>
          </View>
        </View>
        <Text style={s.label}>MILESTONE</Text>
        <View style={s.milestone}>
          <View style={s.milestoneIcon}>
            <Ionicons name="flag-outline" size={23} color={colors.amber} />
          </View>
          <View>
            <Text style={s.milestoneTitle}>Check-in pertama</Text>
            <Text style={s.milestoneText}>
              {data.totalAnalyses
                ? "Anda sudah memulai perjalanan yang baik."
                : "Mulai satu analisis untuk membuka milestone."}
            </Text>
          </View>
        </View>
      </View>
    </Screen>
  );
}
const s = StyleSheet.create({
  root: { padding: 0 },
  center: { justifyContent: "center", alignItems: "center" },
  body: { paddingHorizontal: 20, paddingBottom: 30 },
  kicker: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: colors.brand,
    marginTop: 16,
  },
  title: {
    fontSize: 27,
    lineHeight: 33,
    fontWeight: "900",
    letterSpacing: -0.5,
    color: colors.ink,
    marginTop: 6,
  },
  hero: {
    minHeight: 178,
    marginTop: 20,
    borderRadius: radius.lg,
    backgroundColor: "#E4F5F1",
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  heroCopy: { flex: 1 },
  heroTitle: { fontSize: 15, fontWeight: "800", color: colors.ink },
  heroText: { fontSize: 12, lineHeight: 17, color: "#4D6764", marginTop: 6 },
  label: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
    color: colors.muted,
    marginTop: 27,
    marginBottom: 9,
  },
  metrics: { flexDirection: "row", gap: 12 },
  metric: {
    flex: 1,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  metricIcon: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: colors.mint,
    alignItems: "center",
    justifyContent: "center",
  },
  metricValue: {
    fontSize: 26,
    fontWeight: "900",
    color: colors.ink,
    marginTop: 12,
  },
  metricLabel: { fontSize: 11, color: colors.muted, marginTop: 2 },
  milestone: {
    flexDirection: "row",
    gap: 13,
    padding: 16,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  milestoneIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "#FFF3E1",
    alignItems: "center",
    justifyContent: "center",
  },
  milestoneTitle: { fontSize: 14, fontWeight: "800", color: colors.ink },
  milestoneText: {
    fontSize: 12,
    color: colors.muted,
    lineHeight: 17,
    marginTop: 4,
    maxWidth: 230,
  },
});
