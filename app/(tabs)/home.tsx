import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { ContentItem, getContent, getProfile, getSummary } from "../../lib/api";
import { ScoreRing } from "../../ui/ScoreRing";
import { Screen } from "../../ui/Screen";
import { colors, radius, space } from "../../ui/theme";
export default function Home() {
  const [summary, setSummary] = useState<any>();
  const [profile, setProfile] = useState<any>();
  const [tips, setTips] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const load = async () => {
    try {
      const [a, b, c] = await Promise.all([
        getSummary(),
        getProfile(),
        getContent("tip", 4),
      ]);
      setSummary(a);
      setProfile(b);
      setTips(c);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  useFocusEffect(
    useCallback(() => {
      load();
    }, []),
  );
  if (loading && !summary)
    return (
      <Screen style={s.center}>
        <ActivityIndicator color={colors.brand} />
      </Screen>
    );
  const score = summary?.averageScore;
  const first = profile?.name?.split(" ")[0] || "teman";
  return (
    <Screen style={s.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.content}
      >
        <View style={s.top}>
          <View>
            <Text style={s.kicker}>DAILY POSTURE COACH</Text>
            <Text style={s.greeting}>Halo, {first}.</Text>
          </View>
          <Pressable style={s.avatar} onPress={() => router.push("/profile")}>
            <Text style={s.avatarText}>{first[0]?.toUpperCase()}</Text>
          </Pressable>
        </View>
        <View style={s.hero}>
          <View style={s.heroCopy}>
            <Text style={s.heroEyebrow}>POSTURE SNAPSHOT</Text>
            <Text style={s.heroTitle}>
              {score
                ? "Tubuhmu sedang\nbekerja cukup baik."
                : "Mulai check-in\npostur pertamamu."}
            </Text>
            <Text style={s.heroText}>
              {score
                ? "Ada satu penyesuaian kecil yang bisa membuat dudukmu lebih nyaman."
                : "Dapatkan insight ergonomi yang dibuat untuk setup kerjamu."}
            </Text>
            <Pressable
              style={s.heroCta}
              onPress={() => router.push("/analysis/guidelines")}
            >
              <Text style={s.heroCtaText}>
                {score ? "Lihat fokus hari ini" : "Mulai analisis"}
              </Text>
              <Ionicons
                name="arrow-forward"
                size={17}
                color={colors.brandDark}
              />
            </Pressable>
          </View>
          <ScoreRing score={score} size={112} />
        </View>
        <View style={s.miniGrid}>
          <Pressable
            style={s.miniCard}
            onPress={() => router.push("/progress")}
          >
            <Ionicons
              name="trending-up-outline"
              size={19}
              color={colors.brand}
            />
            <Text style={s.miniValue}>{summary?.thisMonth ?? 0}</Text>
            <Text style={s.miniLabel}>check-in bulan ini</Text>
          </Pressable>
          <Pressable
            style={[s.miniCard, s.miniDark]}
            onPress={() => router.push("/history")}
          >
            <Ionicons name="time-outline" size={21} color="#C9F2EE" />
            <Text style={s.miniDarkTitle}>Lihat perjalanan{`\n`}posturmu</Text>
          </Pressable>
        </View>
        <View style={s.sectionHead}>
          <View>
            <Text style={s.sectionKicker}>UNTUK HARI INI</Text>
            <Text style={s.sectionTitle}>1 menit untuk tubuhmu</Text>
          </View>
          <Ionicons name="sparkles" size={20} color={colors.amber} />
        </View>
        <Pressable
          style={s.focus}
          onPress={() => router.push("/analysis/guidelines")}
        >
          <View style={s.focusIcon}>
            <Ionicons name="body-outline" size={31} color={colors.brand} />
          </View>
          <View style={s.focusCopy}>
            <Text style={s.focusTitle}>Atur posisi duduk netral</Text>
            <Text style={s.focusText}>
              Jaga punggung tersangga dan telapak kaki menapak lantai.
            </Text>
            <Text style={s.focusLink}>Mulai check-in →</Text>
          </View>
        </Pressable>
        <View style={s.sectionHead}>
          <View>
            <Text style={s.sectionKicker}>BELAJAR SEDIKIT</Text>
            <Text style={s.sectionTitle}>Ergonomi, tanpa ribet</Text>
          </View>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.tipRail}
        >
          {tips.slice(0, 3).map((tip, index) => (
            <Pressable
              key={tip.id}
              style={[s.tip, index === 0 && s.tipTeal]}
              onPress={() => router.push(`/content/${tip.id}`)}
            >
              <Ionicons
                name={index === 1 ? "sunny-outline" : "bulb-outline"}
                size={25}
                color={index === 0 ? "#C9F2EE" : colors.brand}
              />
              <Text style={[s.tipTag, index === 0 && s.tipLight]}>
                {tip.category || "ERGONOMI"}
              </Text>
              <Text
                style={[s.tipTitle, index === 0 && s.tipTitleLight]}
                numberOfLines={3}
              >
                {tip.title}
              </Text>
              <View style={s.tipFooter}>
                <Text style={[s.tipTime, index === 0 && s.tipLight]}>
                  {tip.readingMinutes} menit baca
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={14}
                  color={index === 0 ? "#C9F2EE" : colors.brand}
                />
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </ScrollView>
    </Screen>
  );
}
const s = StyleSheet.create({
  screen: { padding: 0 },
  center: { justifyContent: "center", alignItems: "center" },
  content: { padding: space.screen, paddingBottom: space.bottom },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: space.lg,
  },
  kicker: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
    color: colors.muted,
  },
  greeting: {
    fontSize: 29,
    fontWeight: "800",
    color: colors.ink,
    marginTop: space.xxs,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 17,
    backgroundColor: colors.brandDark,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { fontSize: 17, fontWeight: "900", color: "#fff" },
  hero: {
    minHeight: 225,
    borderRadius: radius.lg,
    padding: space.lg,
    backgroundColor: "#DDF4F0",
    flexDirection: "row",
    alignItems: "center",
  },
  heroCopy: { flex: 1 },
  heroEyebrow: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: colors.brandDark,
  },
  heroTitle: {
    fontSize: 22,
    lineHeight: 27,
    fontWeight: "900",
    color: colors.ink,
    marginTop: space.xs,
  },
  heroText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: "#48605E",
    marginTop: space.xs,
    maxWidth: 190,
  },
  heroCta: {
    alignSelf: "flex-start",
    marginTop: space.md,
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: radius.pill,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  heroCtaText: { fontSize: 12, fontWeight: "900", color: colors.brandDark },
  miniGrid: { flexDirection: "row", gap: space.sm, marginTop: space.sm },
  miniCard: {
    flex: 1,
    minHeight: 120,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: space.md,
    borderWidth: 1,
    borderColor: colors.line,
  },
  miniValue: {
    fontSize: 25,
    fontWeight: "900",
    color: colors.ink,
    marginTop: space.md,
  },
  miniLabel: {
    fontSize: 11,
    lineHeight: 15,
    color: colors.muted,
    marginTop: space.xxs,
  },
  miniDark: { backgroundColor: colors.brandDark, borderWidth: 0 },
  miniDarkTitle: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "800",
    color: "#fff",
    marginTop: space.md,
  },
  sectionHead: {
    marginTop: space.xxl,
    marginBottom: space.sm,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionKicker: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
    color: colors.brand,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: colors.ink,
    marginTop: space.xxs,
  },
  focus: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    padding: space.md,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: colors.line,
  },
  focusIcon: {
    width: 62,
    height: 78,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFF9F7",
  },
  focusCopy: { flex: 1, marginLeft: space.sm },
  focusTitle: { fontSize: 15, fontWeight: "800", color: colors.ink },
  focusText: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.muted,
    marginTop: space.xs,
  },
  focusLink: {
    fontSize: 12,
    fontWeight: "900",
    color: colors.brand,
    marginTop: space.xs,
  },
  tipRail: { gap: space.sm, paddingRight: space.screen },
  tip: {
    width: 166,
    minHeight: 191,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.lg,
    padding: space.md,
    justifyContent: "flex-start",
  },
  tipTeal: { backgroundColor: colors.brandDark, borderWidth: 0 },
  tipTag: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.8,
    color: colors.brand,
    marginTop: space.md,
  },
  tipLight: { color: "#B7E8E2" },
  tipTitle: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: "800",
    color: colors.ink,
    marginTop: space.xs,
  },
  tipTitleLight: { color: "#fff" },
  tipFooter: {
    marginTop: "auto",
    paddingTop: space.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tipTime: { fontSize: 10, color: colors.muted },
});
