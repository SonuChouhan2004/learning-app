import React from "react";
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../../lib/ThemeContext";

const categories = [
  { key: "greetings", label: "greetings", icon: require("../../../assets/icons/greetings.png") },
  { key: "alphabets", label: "alphabets", icon: require("../../../assets/icons/alphabets.png") },
  { key: "numbers", label: "numbers", icon: require("../../../assets/icons/numbers.png") },
  { key: "feelings", label: "feelings", icon: require("../../../assets/icons/feelings.png") },
  { key: "illness", label: "illness", icon: require("../../../assets/icons/illness.png") },
  { key: "bodyparts", label: "bodyparts", icon: require("../../../assets/icons/bodyparts.png") },
  { key: "commonwears", label: "clothes", icon: require("../../../assets/icons/commonwears.png") },
  { key: "food", label: "food", icon: require("../../../assets/icons/food.png") },
];

export default function Learning() {
  const router = useRouter();
  const { t } = useTranslation();
  const { isDark, fontSize } = useTheme();

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: isDark ? "#333" : "#a5d6a7" }
      ]}
      onPress={() =>
        router.push(`/categoryPlayer?category=${item.key}&label=${item.label}`)
      }
    >
      <Image source={item.icon} style={styles.icon} />

      {/* ✅ This label now auto-translates */}
      <Text
        style={{
          marginTop: 10,
          fontWeight: "bold",
          fontSize,
          color: isDark ? "#fff" : "#000",
        }}
      >
        {t(item.label)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#121212" : "#f8f8f8" }]}>
      <Text style={[styles.header, { color: isDark ? "#fff" : "#000", fontSize: fontSize + 4 }]}>
        {t("learningHeader")}
      </Text>

      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
        numColumns={2}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20 },
  header: { fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  grid: { paddingHorizontal: 10 },
  card: {
    flex: 1,
    margin: 10,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    aspectRatio: 1,
  },
  icon: { width: 60, height: 60, resizeMode: "contain" },
});
