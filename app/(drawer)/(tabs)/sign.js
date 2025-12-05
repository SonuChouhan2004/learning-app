import React from "react";
import { View, Text, ActivityIndicator } from "react-native";
import useSignModel from "../../hooks/useSignModel"; // adjust if needed

export default function SignScreen() {
  const { model, labels } = useSignModel();

  if (!model || labels.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text>Loading model and labels...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>✅ Model and labels loaded successfully!</Text>
      <Text>Classes: {labels.join(", ")}</Text>
    </View>
  );
}
