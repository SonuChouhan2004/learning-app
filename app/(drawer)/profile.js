import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { supabase } from "../../lib/supabase";
import { useTheme } from "../../lib/ThemeContext";
import { useTranslation } from "react-i18next";
import { Stack } from "expo-router";

export default function Profile() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [loading, setLoading] = useState(false);

  const { isDark, fontSize } = useTheme();
  const { t } = useTranslation();

  useEffect(() => {
    const loadProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        setEmail(user.email || "");
        setUsername(user.user_metadata?.username || "");
        const { data } = await supabase
          .from("profiles")
          .select("profile_pic")
          .eq("id", user.id)
          .single();
        if (data) setProfilePic(data.profile_pic || null);
      }
    };
    loadProfile();
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const userId = user.id;
      const uri = result.assets[0].uri;
      const fileExt = uri.split(".").pop();
      const fileName = `profile-${Date.now()}.${fileExt}`;
      const filePath = `${userId}/${fileName}`;
      try {
        const response = await fetch(uri);
        const blob = await response.blob();
        const { error } = await supabase.storage
          .from("avatars")
          .upload(filePath, blob, {
            contentType: blob.type || "image/jpeg",
            upsert: true,
          });
        if (error) throw error;
        const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
        setProfilePic(data.publicUrl);
      } catch (err) {
        console.error("Upload error:", err);
        alert("Failed to upload image");
      }
    }
  };

  const handleSave = async () => {
    setLoading(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { error } = await supabase
      .from("profiles")
      .upsert({ id: user.id, profile_pic: profilePic });
    setLoading(false);
    if (error) alert(error.message);
    else alert(t("profileUpdated"));
  };

  return (
    <>
      {/* 👇 This sets header title dynamically */}
      <Stack.Screen options={{ title: t("profile") }} />

      <View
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
          {t("profile")}
        </Text>

        <TouchableOpacity onPress={pickImage}>
          {profilePic ? (
            <Image source={{ uri: profilePic }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, { backgroundColor: "#ccc" }]}>
              <Text style={{ fontSize: fontSize }}>+</Text>
            </View>
          )}
        </TouchableOpacity>

        <TextInput
          style={[
            styles.input,
            {
              color: isDark ? "#fff" : "#000",
              borderColor: isDark ? "#666" : "#ccc",
              backgroundColor: isDark ? "#222" : "#f2f2f2",
              fontSize,
            },
          ]}
          value={username}
          editable={false}
        />

        <TextInput
          style={[
            styles.input,
            {
              color: isDark ? "#fff" : "#000",
              borderColor: isDark ? "#666" : "#ccc",
              backgroundColor: isDark ? "#222" : "#f2f2f2",
              fontSize,
            },
          ]}
          value={email}
          editable={false}
        />

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#007AFF" }]}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? t("saving") : t("save")}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: "center",
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  button: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});
