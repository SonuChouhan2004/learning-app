import { Tabs } from "expo-router";
import { useTranslation } from "react-i18next";
import { Text } from "react-native";
import { useTheme } from "../../../lib/ThemeContext";

export default function TabsLayout() {
  const { t } = useTranslation();
  const { isDark, fontSize } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: isDark ? "#121212" : "#fff",
        },
        tabBarLabelStyle: {
          fontSize,
          color: isDark ? "#fff" : "#000",
        },
      }}
    >
      {/* ✅ Home Screen */}
      <Tabs.Screen
        name="home"
        options={{
          title: t("home"),
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>🏠</Text>,
        }}
      />

      {/* ✅ Learning Screen */}
      <Tabs.Screen
        name="learning"
        options={{
          title: t("learning"),
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>📚</Text>,
        }}
      />

      {/* ✅ Sign Screen */}
      <Tabs.Screen
        name="sign"
        options={{
          title: t("sign"),
          tabBarIcon: () => <Text style={{ fontSize: 18 }}>🤟</Text>,
        }}
      />
    </Tabs>
  );
}
