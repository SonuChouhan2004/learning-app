import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyAFyrWzw06iLyRd6bTnxjHNTwg0LjdC1Vo";

const genAI = new GoogleGenerativeAI(API_KEY);

export async function generateSignImage(text) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const prompt = `
Generate a single clear image of the Indian Sign Language (ISL) hand gesture for the word: "${text}".
Show ONLY the hand. Plain white background. High clarity.
Return the result as an inline base64 image.
`;

    const result = await model.generateContent(prompt);

    const response = result.response;
    const candidates = response?.candidates?.[0];
    const parts = candidates?.content?.[0]?.parts || [];

    let base64 = null;
    for (const p of parts) {
      if (p.inlineData?.data) {
        base64 = p.inlineData.data;
        break;
      }
    }

    if (!base64) {
      console.log("No inlineData image found:", response);
      return null;
    }

    return `data:image/png;base64,${base64}`;
  } catch (err) {
    console.error("Google Flash error:", err);
    return null;
  }
}
