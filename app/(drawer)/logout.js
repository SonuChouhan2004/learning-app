import React, { useEffect } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "../../lib/supabase";
import { useTheme } from "../../lib/ThemeContext";

export default function Logout() {
  const router = useRouter();
  const { isDark, fontSize } = useTheme();

  useEffect(() => {
    const signOut = async () => {
      await supabase.auth.signOut();
      router.replace("/(auth)/login");
    };
    signOut();
  }, [router]);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#121212" : "#fff" },
      ]}
    >
      <ActivityIndicator size="large" color="#007AFF" />
      <Text
        style={{ marginTop: 12, color: isDark ? "#ccc" : "#444", fontSize }}
      >
        Logging out...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
