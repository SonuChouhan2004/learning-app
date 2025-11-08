import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-react-native";
import { bundleResourceIO } from "@tensorflow/tfjs-react-native";
import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system";
import { useEffect, useState } from "react";
import { View, Text } from "react-native";

export default function Sign() {
  const [labels, setLabels] = useState([]);
  const [model, setModel] = useState(null);

  useEffect(() => {
    const loadModelAndLabels = async () => {
      try {
        console.log("🧠 Initializing TensorFlow...");
        await tf.ready();
        console.log("✅ TensorFlow ready:", tf.getBackend());

        // ✅ Model files (make sure these paths are correct)
        const modelJson = require("../../../assets/model/model.json");
        const modelWeights = [
          require("../../../assets/model/group1-shard1of3.bin"),
          require("../../../assets/model/group1-shard2of3.bin"),
          require("../../../assets/model/group1-shard3of3.bin"),
        ];

        console.log("📦 Loading model from assets...");
        const loadedModel = await tf.loadGraphModel(bundleResourceIO(modelJson, modelWeights));
        setModel(loadedModel);
        console.log("✅ Model loaded successfully!");

        // ✅ Load labels from the correct path
        const labelsAsset = Asset.fromModule(require("../../../assets/model/labels.json"));
        await labelsAsset.downloadAsync();
        const response = await fetch(labelsAsset.localUri);
        const data = await response.json();
        setLabels(Object.values(data));
        console.log("✅ Labels loaded:", Object.values(data));

      } catch (error) {
        console.error("❌ Error loading model or labels:", error);
      }
    };

    loadModelAndLabels();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>Sign Screen</Text>
      {model ? (
        <Text>✅ Model Loaded</Text>
      ) : (
        <Text>⏳ Loading Model...</Text>
      )}
      {labels.length > 0 && <Text>Labels: {labels.join(", ")}</Text>}
    </View>
  );
}
