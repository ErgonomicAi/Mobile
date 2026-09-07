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
import { getProfile, getSummary } from "../../lib/api";
import { clearSession } from "../../lib/session";
import { ScoreRing } from "../../ui/ScoreRing";
import { Screen } from "../../ui/Screen";
import { colors, radius } from "../../ui/theme";
const rows = [
  ["Riwayat analisis", "time-outline", "/history"],
  ["Progress & milestone", "trending-up-outline", "/progress"],
  ["Privasi & data", "shield-checkmark-outline", ""],
  ["Bantuan & dukungan", "help-circle-outline", ""],
] as const;
export default function Profile() {
  const [p, setP] = useState<any>();
  const [summary, setSummary] = useState<any>();
  useEffect(() => {
    getProfile()
      .then(setP)
      .catch(() => {});
    getSummary()
      .then(setSummary)
      .catch(() => {});
  }, []);
  const logout = async () => {
    await clearSession();
    router.replace("/welcome");
  };
  if (!p)
    return (
      <Screen style={s.center}>
        <ActivityIndicator color={colors.brand} />
      </Screen>
    );
  const name = p.name?.split(" ")[0] || "Ergo";
  return (
    <Screen scroll>
      <View style={s.top}>
        <Text style={s.kicker}>PERSONAL SPACE</Text>
        <Pressable style={s.setting}>
          <Ionicons name="settings-outline" size={20} color={colors.ink} />
        </Pressable>
      </View>
      <View style={s.identity}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{name[0]?.toUpperCase()}</Text>
        </View>
        <View>
          <Text style={s.hello}>Halo, {name}.</Text>
          <Text style={s.email}>{p.email}</Text>
          <View style={s.member}>
            <Ionicons name="sparkles" size={11} color={colors.brand} />
            <Text style={s.memberText}>MEMBANGUN KEBIASAAN BAIK</Text>
          </View>
        </View>
      </View>
      <View style={s.feature}>
        <View style={s.featureCopy}>
          <Text style={s.featureKicker}>POSTURE PORTRAIT</Text>
          <Text style={s.featureTitle}>
            {summary?.totalAnalyses ?? 0} check-in{`\n`}telah kamu selesaikan.
          </Text>
          <Pressable onPress={() => router.push("/progress")}>
            <Text style={s.featureLink}>Lihat perjalananmu →</Text>
          </Pressable>
        </View>
        <ScoreRing score={summary?.averageScore} size={108} />
      </View>
      <Text style={s.label}>RINGKASAN</Text>
      <View style={s.statRow}>
        {[
          [summary?.thisMonth ?? 0, "Bulan ini"],
          [summary?.totalAnalyses ?? 0, "Total check-in"],
          ["—", "Hari beruntun"],
        ].map(([value, label]) => (
          <View key={label} style={s.stat}>
            <Text style={s.statValue}>{value}</Text>
            <Text style={s.statLabel}>{label}</Text>
          </View>
        ))}
      </View>
      <Text style={s.label}>RUANG PRIBADI</Text>
      <View style={s.menu}>
        {rows.map(([title, icon, path], i) => (
          <Pressable
            key={title}
            style={[s.row, i < rows.length - 1 && s.border]}
            onPress={() => path && router.push(path as any)}
          >
            <View style={s.rowIcon}>
              <Ionicons name={icon as any} size={19} color={colors.brand} />
            </View>
            <Text style={s.rowText}>{title}</Text>
            {path ? (
              <Ionicons name="chevron-forward" size={18} color="#9AA7B2" />
            ) : (
              <Text style={s.soon}>SEGERA</Text>
            )}
          </Pressable>
        ))}
      </View>
      <Pressable style={s.logout} onPress={logout}>
        <Ionicons name="log-out-outline" size={18} color={colors.danger} />
        <Text style={s.logoutText}>Keluar dari akun</Text>
      </Pressable>
      <Text style={s.version}>ERGO AI · VERSI 1.0</Text>
    </Screen>
  );
}
const s = StyleSheet.create({
  center: { justifyContent: "center", alignItems: "center" },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  kicker: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: colors.brand,
  },
  setting: {
    height: 40,
    width: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  identity: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 22,
  },
  avatar: {
    height: 67,
    width: 67,
    borderRadius: 23,
    backgroundColor: colors.brandDark,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { fontSize: 27, fontWeight: "900", color: "#fff" },
  hello: {
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: -0.4,
    color: colors.ink,
    marginLeft: 14,
  },
  email: { fontSize: 12, color: colors.muted, marginTop: 3, marginLeft: 14 },
  member: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
    marginTop: 8,
    marginLeft: 14,
  },
  memberText: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.8,
    color: colors.brand,
  },
  feature: {
    borderRadius: radius.lg,
    padding: 19,
    backgroundColor: "#132F3A",
    minHeight: 150,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },
  featureCopy: { flex: 1 },
  featureKicker: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
    color: "#9CDCD5",
  },
  featureTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "800",
    color: "#fff",
    marginTop: 8,
  },
  featureLink: {
    fontSize: 11,
    fontWeight: "900",
    color: "#AEEDE7",
    marginTop: 12,
  },
  label: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
    color: colors.muted,
    marginTop: 27,
    marginBottom: 9,
  },
  statRow: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    flexDirection: "row",
    paddingVertical: 16,
  },
  stat: { flex: 1, alignItems: "center" },
  statValue: { fontSize: 21, fontWeight: "900", color: colors.ink },
  statLabel: {
    fontSize: 10,
    textAlign: "center",
    color: colors.muted,
    marginTop: 4,
  },
  menu: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: "hidden",
  },
  row: {
    height: 65,
    paddingHorizontal: 14,
    alignItems: "center",
    flexDirection: "row",
  },
  border: { borderBottomWidth: 1, borderColor: colors.line },
  rowIcon: {
    height: 35,
    width: 35,
    borderRadius: 12,
    backgroundColor: colors.mint,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  rowText: { flex: 1, fontSize: 14, fontWeight: "700", color: colors.ink },
  soon: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.6,
    color: colors.muted,
  },
  logout: {
    height: 53,
    marginTop: 20,
    borderRadius: radius.md,
    backgroundColor: "#FFF4F4",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  logoutText: { fontSize: 14, fontWeight: "800", color: colors.danger },
  version: {
    fontSize: 10,
    letterSpacing: 0.8,
    color: colors.muted,
    textAlign: "center",
    marginTop: 19,
  },
});
