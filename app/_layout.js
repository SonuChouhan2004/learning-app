import React, { useEffect, useState } from "react";
import { Slot, useRouter, useSegments } from "expo-router";
import "react-native-reanimated";
import { supabase } from "../lib/supabase";
import { ActivityIndicator, View } from "react-native";
import { ThemeProvider } from "../lib/ThemeContext";

export default function RootLayout() {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    );

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (loading) return;
    const inAuthGroup = segments[0] === "(auth)";
    if (!session && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (session && inAuthGroup) {
      router.replace("/(drawer)/(tabs)/home");
    }
  }, [session, segments, loading, router]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
  <ThemeProvider>
    <Slot />
  </ThemeProvider>
);
}
