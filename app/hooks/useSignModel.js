import * as tf from '@tensorflow/tfjs';
import { bundleResourceIO } from '@tensorflow/tfjs-react-native';
import { Asset } from 'expo-asset';
import { useEffect, useState } from 'react';

export default function useSignModel() {
  const [model, setModel] = useState(null);
  const [labels, setLabels] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loadModelAndLabels = async () => {
      try {
        console.log("🧠 Initializing TensorFlow...");
        await tf.ready();
        console.log("✅ TensorFlow ready:", tf.getBackend());

        // 🧩 Load model from local assets
        const modelJson = require('../../assets/model/model.json');
        const modelWeights = [
          require('../../assets/model/group1-shard1of3.bin'),
          require('../../assets/model/group1-shard2of3.bin'),
          require('../../assets/model/group1-shard3of3.bin'),
        ];

        const loadedModel = await tf.loadLayersModel(
          bundleResourceIO(modelJson, modelWeights)
        );
        console.log("✅ Model loaded successfully");
        setModel(loadedModel);

        // 📦 Load labels.json from assets
        const labelsAsset = Asset.fromModule(require('../../assets/model/labels.json'));
        await labelsAsset.downloadAsync();
        const response = await fetch(labelsAsset.localUri);
        const data = await response.json();

        // Ensure we store them as a clean array
        const labelArray = Array.isArray(data)
          ? data
          : Object.values(data);

        setLabels(labelArray);
        console.log("✅ Labels loaded:", labelArray);

        setIsReady(true);
      } catch (error) {
        console.error("❌ Error loading model or labels:", error);
      }
    };

    loadModelAndLabels();
  }, []);

  return { model, labels, isReady };
}
