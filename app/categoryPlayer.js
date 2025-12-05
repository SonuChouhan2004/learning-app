import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, ActivityIndicator } from "react-native";
import { Video } from "expo-av";
import { useLocalSearchParams } from "expo-router";
import { supabase } from "../lib/supabase";
import { useTranslation } from "react-i18next";
import { useTheme } from "../lib/ThemeContext";

export default function CategoryPlayer() {
  const { category } = useLocalSearchParams();
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();
  const { isDark, fontSize } = useTheme();

  // ✅ Format file name into readable text
  const formatName = (fileName) => {
    return fileName
      .replace(".mp4", "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  };

  // ✅ Get translated word if available
  const getTranslatedWord = (fileName) => {
    const key = fileName.replace(".mp4", "");
    const translation = t(`words.${key}`);
    // If translation is missing, fallback to formatted English version
    return translation === `words.${key}` ? formatName(fileName) : translation;
  };

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      const { data, error } = await supabase.storage
        .from("categories")
        .list(`${category}/`, { limit: 100 });

      if (error) {
        console.error("Error fetching videos:", error.message);
        setLoading(false);
        return;
      }

      // ✅ Filter only valid video files
      const filteredFiles = data.filter(
        (file) => file.name && file.name.endsWith(".mp4") && !file.name.startsWith(".")
      );

      if (filteredFiles.length === 0) {
        setVideos([]);
        setLoading(false);
        return;
      }

      const videoList = filteredFiles.map((file) => ({
        name: file.name,
        url: supabase.storage
          .from("categories")
          .getPublicUrl(`${category}/${file.name}`).data.publicUrl,
      }));

      setVideos(videoList);
      setCurrentIndex(0);
      setLoading(false);
    };

    fetchVideos();
  }, [category]);

  const nextVideo = () => setCurrentIndex((prev) => (prev + 1) % videos.length);
  const prevVideo = () => setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (videos.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={[styles.noVideoText, { color: isDark ? "#fff" : "#000" }]}>
          {t("videoNotFound")}
        </Text>
      </View>
    );
  }

  const currentVideo = videos[currentIndex];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#121212" : "#fff" }]}>
      {/* ✅ Localized Category Title */}
      <Text
        style={[
          styles.title,
          { color: isDark ? "#fff" : "#000", fontSize: fontSize + 6 },
        ]}
      >
        {t(category)}
      </Text>

      {/* ✅ Video Player */}
      <Video
        source={{ uri: currentVideo.url }}
        style={styles.video}
        resizeMode="contain"
        useNativeControls
        shouldPlay
      />

      {/* ✅ Localized Word Text */}
      <Text
        style={[
          styles.wordText,
          { color: isDark ? "#fff" : "#333", fontSize: fontSize + 2 },
        ]}
      >
        {getTranslatedWord(currentVideo.name)}
      </Text>

      {/* ✅ Localized Controls */}
      <View style={styles.controls}>
        <Button title={t("prev")} onPress={prevVideo} />
        <Text
          style={[
            styles.index,
            { color: isDark ? "#fff" : "#000", fontSize: fontSize },
          ]}
        >
          {currentIndex + 1} / {videos.length}
        </Text>
        <Button title={t("next")} onPress={nextVideo} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { textAlign: "center", fontWeight: "bold", marginBottom: 10 },
  video: {
    width: "100%",
    height: 300,
    backgroundColor: "#000",
    borderRadius: 10,
  },
  wordText: {
    textAlign: "center",
    fontWeight: "600",
    marginTop: 15,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    alignItems: "center",
  },
  index: { fontWeight: "bold" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  noVideoText: { fontSize: 16, textAlign: "center", paddingHorizontal: 20 },
});

