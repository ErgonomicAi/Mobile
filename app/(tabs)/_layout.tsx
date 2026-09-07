import { Tabs } from "expo-router";
import { Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#087F7A",
        tabBarInactiveTintColor: "#8793A0",
        tabBarStyle: {
          height: Platform.OS === "ios" ? 84 : 72,
          paddingTop: 7,
          borderTopColor: "#E7ECEC",
          borderTopWidth: 1,
          backgroundColor: "#FFFFFF",
        },
        tabBarItemStyle: { borderRadius: 18, marginHorizontal: 5 },
        tabBarLabelStyle: { fontWeight: "800", fontSize: 11, marginTop: -2 },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="analyze"
        options={{
          title: "Analisis",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="scan-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
