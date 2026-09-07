import { StyleSheet, Text, View } from "react-native";
import { colors } from "./theme";
export function ScoreRing({
  score,
  size = 122,
}: {
  score?: number | null;
  size?: number;
  label?: string;
}) {
  const value = typeof score === "number" ? score : "—";
  const tone =
    typeof score === "number" && score < 60 ? colors.amber : colors.brand;
  return (
    <View
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: tone,
        },
      ]}
    >
      <Text style={[styles.score, { fontSize: size * 0.34, color: tone }]}>
        {value}
      </Text>
      <Text style={styles.outof}>/100</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  ring: {
    borderWidth: 8,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  score: { fontWeight: "900", letterSpacing: -1, lineHeight: 40 },
  outof: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.muted,
    marginTop: -2,
  },
});
