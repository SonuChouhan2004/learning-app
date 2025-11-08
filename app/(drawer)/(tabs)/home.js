import React, { useEffect, useState } from "react";
import { View, Text, TextInput, StyleSheet, ActivityIndicator } from "react-native";
import { Video } from "expo-av";
import { supabase } from "../../../lib/supabase";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../../lib/ThemeContext";

export default function Home() {
  const [username, setUsername] = useState("User");
  const [search, setSearch] = useState("");
  const [videoUrl, setVideoUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();
  const { isDark, fontSize } = useTheme();

  useEffect(() => {
  const getUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUsername(user.user_metadata?.username || "User");
    }
  };
  getUser();
}, []);

  // map words to numbers (keep / extend as needed)
  const numberMap = {
    one: "1", two: "2", three: "3", four: "4", five: "5",
    six: "6", seven: "7", eight: "8", nine: "9", ten: "10",
  };

  // Normalize search:
  // - numeric input "1" -> "1.mp4"
  // - word "one" -> "1.mp4"
  // - phrases -> "good_morning.mp4"
  const normalize = (text) => {
    if (!text) return null;
    const raw = text.trim().toLowerCase();

    // 1) pure digits (e.g., "1", "12")
    if (/^\d+$/.test(raw)) {
      return `${raw}.mp4`;
    }

    // 2) word numbers (one, two, ...)
    if (numberMap[raw]) {
      return `${numberMap[raw]}.mp4`;
    }

    // 3) default: replace whitespace with underscore
    return `${raw.replace(/\s+/g, "_")}.mp4`;
  };

  // Search Supabase for matching video (parallelized, with uppercase-letter fallback for single letters)
  const handleSearch = async (text) => {
    setSearch(text);
    setVideoUrl(null);

    if (!text || !text.trim()) {
      return;
    }

    const fileName = normalize(text);
    if (!fileName) return;

    setLoading(true);

    // folders to search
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
        // generate variants: lowercase fileName always, and for single-letter alphabets try uppercase fallback
        const variants = [fileName];

        // if single-letter filename like 'a.mp4', add 'A.mp4' as fallback
        if (/^[a-z]\.mp4$/.test(fileName)) {
          variants.push(fileName[0].toUpperCase() + fileName.slice(1));
        }

        for (const variant of variants) {
          // get public URL for this candidate path
          const { data } = supabase.storage.from("categories").getPublicUrl(`${folder}/${variant}`);
          const publicUrl = data?.publicUrl;
          if (!publicUrl) continue;

          // push a promise that resolves to the publicUrl if HEAD ok, otherwise null
          checks.push(
            fetch(publicUrl, { method: "HEAD" })
              .then((res) => (res && res.ok ? publicUrl : null))
              .catch(() => null)
          );
        }
      }

      if (checks.length === 0) {
        // nothing to check (maybe bucket not public or paths wrong)
        setVideoUrl(null);
        setLoading(false);
        return;
      }

      // run all checks in parallel and pick first truthy result
      const results = await Promise.all(checks);
      const found = results.find((r) => !!r);

      if (found) {
        setVideoUrl(found);
      } else {
        setVideoUrl(null);
      }
    } catch (err) {
      console.error("handleSearch error:", err);
      setVideoUrl(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#121212" : "#fff" }]}>
      <Text style={[styles.welcome, { color: isDark ? "#fff" : "#000", fontSize: fontSize + 8 }]}>
        {t("hello")}, {username} 👋
      </Text>

      <Text style={[styles.subtitle, { color: isDark ? "#ccc" : "#333", fontSize: fontSize + 2 }]}>
        {t("namaste")} 🙏
      </Text>

      <Video
        source={require("../../../assets/Namaste.mp4")}
        style={styles.video}
        resizeMode="contain"
        useNativeControls
        shouldPlay
      />

      <TextInput
        style={[
          styles.search,
          { color: isDark ? "#fff" : "#000", borderColor: isDark ? "#666" : "#ccc", fontSize },
        ]}
        placeholder={t("searchPlaceholder")}
        placeholderTextColor={isDark ? "#aaa" : "#555"}
        value={search}
        onChangeText={handleSearch}
      />

      {loading && <ActivityIndicator size="small" color="#007AFF" style={{ marginTop: 12 }} />}

      {videoUrl ? (
        <Video
          source={{ uri: videoUrl }}
          style={styles.video}
          resizeMode="contain"
          useNativeControls
          shouldPlay
        />
      ) : search && !loading ? (
        <Text style={{ marginTop: 10, color: "red", fontSize }}>{t("videoNotFound")}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  welcome: { fontWeight: "bold", marginBottom: 10 },
  subtitle: { marginBottom: 10 },
  video: { width: "100%", height: 200, marginTop: 15, borderRadius: 10, backgroundColor: "#000" },
  search: { borderWidth: 1, borderRadius: 10, padding: 10, marginTop: 15 },
});
