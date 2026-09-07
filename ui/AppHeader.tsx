import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, space } from "./theme";

export function AppHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: "share" | "more";
}) {
  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/home");
  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={goBack}
        hitSlop={10}
        style={styles.back}
        accessibilityLabel="Kembali"
      >
        <Ionicons name="arrow-back" size={22} color={colors.ink} />
      </Pressable>
      <View style={styles.copy}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
      {action ? (
        <Pressable style={styles.back} hitSlop={10}>
          <Ionicons
            name={action === "share" ? "share-outline" : "ellipsis-horizontal"}
            size={21}
            color={colors.ink}
          />
        </Pressable>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: {
    height: 64,
    backgroundColor: colors.canvas,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: space.screen,
  },
  back: {
    width: space.touch,
    height: space.touch,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
  },
  placeholder: { width: space.touch },
  copy: { flex: 1, marginHorizontal: space.sm },
  title: { fontSize: 16, fontWeight: "800", color: colors.ink },
  subtitle: { fontSize: 11, color: colors.muted, marginTop: 2 },
});
