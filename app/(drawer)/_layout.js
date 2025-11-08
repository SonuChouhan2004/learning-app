import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { withLayoutContext } from "expo-router";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../lib/ThemeContext";
import { Text } from "react-native";

const { Navigator } = createDrawerNavigator();
const Drawer = withLayoutContext(Navigator);

export default function DrawerLayout() {
  const { t } = useTranslation();
  const { isDark, fontSize } = useTheme();

  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: isDark ? "#121212" : "#f8f8f8" },
        headerTintColor: isDark ? "#fff" : "#000",
        drawerStyle: { backgroundColor: isDark ? "#121212" : "#fff" },
        drawerLabel: ({ focused, color, children }) => (
          <Text
            style={{
              color: isDark ? "#fff" : "#000",
              fontSize,
              fontWeight: focused ? "bold" : "normal",
            }}
          >
            {children}
          </Text>
        ),
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{ drawerLabel: t("home"), title: t("home") }}
      />
      <Drawer.Screen name="profile" options={{ drawerLabel: t("profile") }} />
      <Drawer.Screen name="faq" options={{ drawerLabel: t("faq") }} />
      <Drawer.Screen name="settings" options={{ drawerLabel: t("settings") }} />
      <Drawer.Screen name="logout" options={{ drawerLabel: t("logout") }} />
    </Drawer>
  );
}
