import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";
import { colors, radius } from "./theme";
export function PrimaryButton({
  title,
  onPress,
  style,
  disabled,
}: {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, disabled && styles.disabled, style]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.brand,
    borderRadius: radius.md,
  },
  disabled: { opacity: 0.55 },
  text: { color: "#fff", fontSize: 16, fontWeight: "800" },
});
