import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, ActivityIndicator } from "react-native";
import { Video } from "expo-av";
import { useLocalSearchParams } from "expo-router";
import { supabase } from "../lib/supabase";

export default function CategoryPlayer() {
  const { category } = useLocalSearchParams();
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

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

      if (!data || data.length === 0) {
        console.warn("No videos found in this category.");
        setVideos([]);
        setLoading(false);
        return;
      }

      const urls = data.map(
        (file) =>
          supabase.storage.from("categories").getPublicUrl(`${category}/${file.name}`).data
            .publicUrl
      );

      setVideos(urls);
      setCurrentIndex(0);
      setLoading(false);
    };

    fetchVideos();
  }, [category]);

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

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
        <Text>No videos found in this category.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{category.toUpperCase()}</Text>
      <Video
        source={{ uri: videos[currentIndex] }}
        style={styles.video}
        resizeMode="contain"
        useNativeControls
        shouldPlay
      />
      <View style={styles.controls}>
        <Button title="Prev" onPress={prevVideo} />
        <Text style={styles.index}>
          {currentIndex + 1} / {videos.length}
        </Text>
        <Button title="Next" onPress={nextVideo} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  video: { width: "100%", height: 300, backgroundColor: "#000", borderRadius: 10 },
  controls: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    alignItems: "center",
  },
  index: { fontSize: 16, fontWeight: "bold" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
