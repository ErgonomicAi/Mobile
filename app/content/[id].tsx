import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { getContentItem } from "../../lib/api";
import { AppHeader } from "../../ui/AppHeader";
import { colors, radius } from "../../ui/theme";
const asset = (url?: string) =>
  url
    ? url.startsWith("http")
      ? url
      : `${(process.env.EXPO_PUBLIC_API_URL || "").replace("/api", "")}${url}`
    : undefined;
export default function ContentDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [item, setItem] = useState<any>();
  useEffect(() => {
    getContentItem(id)
      .then(setItem)
      .catch(() => {});
  }, [id]);
  if (!item)
    return (
      <SafeAreaView style={s.center} edges={["top"]}>
        <ActivityIndicator color={colors.brand} />
      </SafeAreaView>
    );
  return (
    <SafeAreaView style={s.root} edges={["top"]}>
      <AppHeader
        title="Insight ergonomi"
        subtitle={`${item.readingMinutes} menit membaca`}
        action="share"
      />
      <ScrollView contentContainerStyle={s.page}>
        {asset(item.thumbnailUrl) && (
          <Image source={{ uri: asset(item.thumbnailUrl) }} style={s.image} />
        )}
        <Text style={s.category}>
          {item.category || "ERGONOMI"} · {item.readingMinutes} MENIT
        </Text>
        <Text style={s.title}>{item.title}</Text>
        <View style={s.rule} />
        <Text style={s.body}>{item.body ?? item.excerpt}</Text>
        <View style={s.tip}>
          <Text style={s.tipEyebrow}>INGAT</Text>
          <Text style={s.tipText}>
            Perubahan kecil yang dilakukan konsisten lebih berarti daripada
            perubahan besar yang hanya sekali.
          </Text>
        </View>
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
    backgroundColor: colors.canvas,
  },
  page: { padding: 20, paddingBottom: 38 },
  image: {
    width: "100%",
    height: 220,
    borderRadius: radius.lg,
    resizeMode: "cover",
    marginBottom: 20,
  },
  category: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.1,
    color: colors.brand,
  },
  title: {
    fontSize: 29,
    lineHeight: 36,
    fontWeight: "900",
    letterSpacing: -0.6,
    color: colors.ink,
    marginTop: 8,
  },
  rule: { height: 1, backgroundColor: colors.line, marginVertical: 20 },
  body: { fontSize: 16, lineHeight: 27, color: "#40505F" },
  tip: {
    backgroundColor: colors.mint,
    borderRadius: radius.lg,
    padding: 18,
    marginTop: 24,
  },
  tipEyebrow: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
    color: colors.brand,
  },
  tipText: {
    fontSize: 13,
    lineHeight: 19,
    color: "#355450",
    fontWeight: "600",
    marginTop: 7,
  },
});
