// app/+not-found.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function NotFound() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>This screen does not exist.</Text>
      <Link href="/(auth)/login" style={styles.link}>
        <Text style={{ color: "#007AFF" }}>Go to Login</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 18, marginBottom: 12 },
  link: { padding: 10 }
});
