import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../lib/ThemeContext";
import { Stack } from "expo-router";

export default function FAQ() {
  const [expanded, setExpanded] = useState(null);
  const { t } = useTranslation();
  const { isDark, fontSize } = useTheme();

  const faqData = [
    { question: t("faq_q1"), answer: t("faq_a1") },
    { question: t("faq_q2"), answer: t("faq_a2") },
    { question: t("faq_q3"), answer: t("faq_a3") },
    { question: t("faq_q4"), answer: t("faq_a4") },
    { question: t("faq_q5"), answer: t("faq_a5") },
  ];

  const toggleExpand = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  return (
    <>
      {/* 👇 Header title changes with language */}
      <Stack.Screen options={{ title: t("faq") }} />

      <ScrollView
        style={[
          styles.container,
          { backgroundColor: isDark ? "#121212" : "#fff" },
        ]}
      >
        <Text
          style={[
            styles.title,
            { color: isDark ? "#fff" : "#000", fontSize: fontSize + 6 },
          ]}
        >
          {t("faq")}
        </Text>

        {faqData.map((item, index) => (
          <View key={index} style={styles.faqItem}>
            <TouchableOpacity onPress={() => toggleExpand(index)}>
              <Text
                style={[
                  styles.question,
                  {
                    color: isDark ? "#4da6ff" : "#007AFF",
                    fontSize: fontSize + 2,
                  },
                ]}
              >
                {expanded === index ? "− " : "+ "} {item.question}
              </Text>
            </TouchableOpacity>
            {expanded === index && (
              <Text
                style={[
                  styles.answer,
                  { color: isDark ? "#ccc" : "#444", fontSize },
                ]}
              >
                {item.answer}
              </Text>
            )}
          </View>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontWeight: "700", marginBottom: 20 },
  faqItem: { marginBottom: 15 },
  question: { fontWeight: "600" },
  answer: { marginTop: 8, lineHeight: 20 },
});
