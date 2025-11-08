import React from "react";
import { View, Text, Button, StyleSheet, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import i18n from "../../lib/i18n";
import { useTheme } from "../../lib/ThemeContext";
import { Stack } from "expo-router";

export default function Settings() {
  const { t } = useTranslation();
  const { isDark, fontSize, toggleTheme, changeFontSize } = useTheme();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <>
      {/* 👇 This updates the header title */}
      <Stack.Screen options={{ title: t("settings") }} />

      <View
        style={[
          styles.container,
          { backgroundColor: isDark ? "#121212" : "#f5f5f5" },
        ]}
      >
        <Text
          style={[
            styles.title,
            { color: isDark ? "#fff" : "#000", fontSize: fontSize + 4 },
          ]}
        >
          {t("settings")}
        </Text>

        {/* Language */}
        <Text
          style={[
            styles.sectionTitle,
            { color: isDark ? "#fff" : "#000", fontSize },
          ]}
        >
          {t("changeLanguage")}
        </Text>
        <View style={styles.row}>
          <Button title="EN" onPress={() => changeLanguage("en")} />
          <Button title="हिंदी" onPress={() => changeLanguage("hi")} />
          <Button title="ಕನ್ನಡ" onPress={() => changeLanguage("kn")} />
        </View>

        {/* Theme */}
        <Text
          style={[
            styles.sectionTitle,
            { color: isDark ? "#fff" : "#000", fontSize },
          ]}
        >
          {t("changeTheme")}
        </Text>
        <TouchableOpacity style={styles.button} onPress={toggleTheme}>
          <Text style={{ color: "#fff", fontSize }}>
            {isDark ? t("light") : t("dark")}
          </Text>
        </TouchableOpacity>

        {/* Font Size */}
        <Text
          style={[
            styles.sectionTitle,
            { color: isDark ? "#fff" : "#000", fontSize },
          ]}
        >
          {t("changeFontSize")}
        </Text>
        <View style={styles.row}>
          <Button title={t("small")} onPress={() => changeFontSize(14)} />
          <Button title={t("medium")} onPress={() => changeFontSize(16)} />
          <Button title={t("large")} onPress={() => changeFontSize(20)} />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontWeight: "bold", marginBottom: 20 },
  sectionTitle: { marginTop: 15, marginBottom: 5, fontWeight: "600" },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  button: {
    backgroundColor: "#6200ee",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 5,
  },
});
