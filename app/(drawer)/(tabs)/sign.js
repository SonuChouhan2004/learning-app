import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-react-native";
import { useEffect } from "react";
import { Text } from "react-native";

export default function Sign() {
  useEffect(() => {
    const loadModel = async () => {
      try {
        console.log("🧠 Initializing TensorFlow...");
        await tf.ready();
        console.log("✅ TensorFlow ready:", tf.getBackend());

        // ✅ Correct for layers-model
        const MODEL_URL =
          "https://raw.githubusercontent.com/SonuChouhan2004/learning-app/main/assets/model/model.json";

        const model = await tf.loadLayersModel(MODEL_URL);
        console.log("✅ Model loaded successfully!");

        // Run a dummy tensor to test model
        const dummy = tf.zeros([1, 128, 128, 3]);
        const output = model.predict(dummy);
        console.log("✅ Model output shape:", output.shape);
      } catch (err) {
        console.error("❌ Error loading model or labels:", err);
      }
    };

    loadModel();
  }, []);

  return <Text>Loading model...</Text>;
}
