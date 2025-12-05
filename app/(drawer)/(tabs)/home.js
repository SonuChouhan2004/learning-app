import { Video } from "expo-av";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { supabase } from "../../../lib/supabase";
import { useTheme } from "../../../lib/ThemeContext";

// ⭐ Import Google Flash text → image
import { generateSignImage } from "../../../lib/google";

export default function Home() {
  const [username, setUsername] = useState("User");
  const [search, setSearch] = useState("");
  const [videoUrl, setVideoUrl] = useState(null);
  const [signImage, setSignImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();
  const { isDark, fontSize } = useTheme();

  // Load username from Supabase
  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setUsername(user.user_metadata?.username || "User");
      }
    };

    getUser();
  }, []);

  // Number word → number mapping
  const numberMap = {
    one: "1",
    two: "2",
    three: "3",
    four: "4",
    five: "5",
    six: "6",
    seven: "7",
    eight: "8",
    nine: "9",
    ten: "10",
  };

  // Normalize search text
  const normalize = (text) => {
    if (!text) return null;
    const raw = text.trim().toLowerCase();

    if (/^\d+$/.test(raw)) return `${raw}.mp4`;
    if (numberMap[raw]) return `${numberMap[raw]}.mp4`;

    return `${raw.replace(/\s+/g, "_")}.mp4`;
  };

  // MAIN SEARCH FUNCTION
  const handleSearch = async (text) => {
    setSearch(text);
    setVideoUrl(null);
    setSignImage(null);

    if (!text || !text.trim()) return;

    const fileName = normalize(text);
    if (!fileName) return;

    setLoading(true);

    const folders = [
      "alphabets",
      "numbers",
      "greetings",
      "feelings",
      "illness",
      "bodyparts",
      "food",
      "commonwears",
    ];

    try {
      const checks = [];

      for (const folder of folders) {
        const variants = [fileName];

        if (/^[a-z]\.mp4$/.test(fileName)) {
          variants.push(fileName[0].toUpperCase() + fileName.slice(1));
        }

        for (const variant of variants) {
          const { data } = supabase.storage
            .from("categories")
            .getPublicUrl(`${folder}/${variant}`);

          const publicUrl = data?.publicUrl;
          if (!publicUrl) continue;

          checks.push(
            fetch(publicUrl, { method: "HEAD" })
              .then((res) => (res.ok ? publicUrl : null))
              .catch(() => null)
          );
        }
      }

      const results = await Promise.all(checks);
      const foundVideo = results.find((r) => !!r);

      if (foundVideo) {
        setVideoUrl(foundVideo);
      } else {
        // ⭐ FALLBACK → Google AI Flash text → sign image
        console.log("Video not found → Generating image using Google Flash");

        const aiImage = await generateSignImage(text);

        if (aiImage) {
          setSignImage(aiImage);
        }
      }
    } catch (err) {
      console.error("handleSearch error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#121212" : "#fff" },
      ]}
    >
      <Text
        style={[
          styles.welcome,
          { color: isDark ? "#fff" : "#000", fontSize: fontSize + 8 },
        ]}
      >
        {t("hello")}, {username} 👋
      </Text>

      <Text
        style={[
          styles.subtitle,
          { color: isDark ? "#ccc" : "#333", fontSize: fontSize + 2 },
        ]}
      >
        {t("namaste")} 🙏
      </Text>

      <Video
        source={require("../../../assets/Namaste.mp4")}
        style={styles.video}
        resizeMode="contain"
        shouldPlay
        useNativeControls
      />

      <TextInput
        style={[
          styles.search,
          {
            color: isDark ? "#fff" : "#000",
            borderColor: isDark ? "#666" : "#ccc",
            fontSize,
          },
        ]}
        placeholder={t("searchPlaceholder")}
        placeholderTextColor={isDark ? "#aaa" : "#555"}
        value={search}
        onChangeText={handleSearch}
      />

      {loading && (
        <ActivityIndicator size="small" color="#007AFF" style={{ marginTop: 12 }} />
      )}

      {/* PRIORITY 1 — Supabase Video */}
      {videoUrl && (
        <Video
          source={{ uri: videoUrl }}
          style={styles.video}
          resizeMode="contain"
          useNativeControls
          shouldPlay
        />
      )}

      {/* PRIORITY 2 — Google Flash Image */}
      {!videoUrl && signImage && !loading && (
        <Image
          source={{ uri: signImage }}
          style={{
            width: "100%",
            height: 300,
            marginTop: 20,
            borderRadius: 10,
            backgroundColor: "#000",
            resizeMode: "contain",
          }}
        />
      )}

      {/* NO RESULT */}
      {!videoUrl && !signImage && search && !loading && (
        <Text style={{ marginTop: 10, color: "red", fontSize }}>
          {t("videoNotFound")}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  welcome: { fontWeight: "bold", marginBottom: 10 },
  subtitle: { marginBottom: 10 },
  video: {
    width: "100%",
    height: 200,
    marginTop: 15,
    borderRadius: 10,
    backgroundColor: "#000",
  },
  search: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginTop: 15,
  },
});
