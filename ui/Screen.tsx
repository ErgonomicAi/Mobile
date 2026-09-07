import { PropsWithChildren } from "react";
import { ScrollView, StyleProp, StyleSheet, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, space } from "./theme";
export function Screen({
  children,
  scroll = false,
  flush = false,
  style,
}: PropsWithChildren<{
  scroll?: boolean;
  flush?: boolean;
  style?: StyleProp<ViewStyle>;
}>) {
  if (scroll)
    return (
      <SafeAreaView style={[styles.safe, style]} edges={["top"]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scroll, flush && styles.flush]}
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  return (
    <SafeAreaView style={[styles.safe, style]} edges={["top"]}>
      {children}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  scroll: {
    paddingHorizontal: space.screen,
    paddingTop: space.md,
    paddingBottom: space.bottom,
  },
  flush: { paddingHorizontal: 0, paddingTop: 0 },
});
