import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Translation resources
const resources = {
  en: {
    translation: {
      home: "Home",
      learning: "Learning",
      sign: "Sign",
      profile: "Profile",
      faq: "FAQs",
      settings: "Settings",
      logout: "Logout",
      hello: "Hello",

      namaste: "Namaste",
      searchPlaceholder: "Search text to see sign...",
      videoNotFound: "Video not found",
      learningHeader: "Learning new things here",
      signTitle: "Sign to Text",
      signDescription: "Convert hand signs into letters in real time.",
      start: "Start",
      stop: "Stop",
      prediction: "Prediction",
      greetings: "Greetings",
      alphabets: "Alphabets",
      numbers: "Numbers",
      feelings: "Feelings",
      illness: "Illness",
      bodyparts: "Body Parts",
      clothes: "Clothes",
      food: "Food",

      changeLanguage: "Change Language",
      changeTheme: "Change Theme",
      changeFontSize: "Change Font Size",
      light: "Light",
      dark: "Dark",
      small: "Small",
      medium: "Medium",
      large: "Large",

      // FAQ translations
      faq_q1: "What is SignMate?",
      faq_a1:
        "SignMate is a learning app that helps users understand Indian Sign Language through videos and interactive lessons.",

      faq_q2: "Do I need an account?",
      faq_a2:
        "Yes, you need to sign up with your email and password to access lessons and personalized features.",

      faq_q3: "How can I learn alphabets?",
      faq_a3:
        "Go to the Learning tab, select 'Alphabets', and browse through videos from A to Z with navigation controls.",

      faq_q4: "What is the 'Sign' tab for?",
      faq_a4:
        "The Sign tab allows you to perform signs (like alphabets, numbers, and common words) and converts them into text.",

      faq_q5: "Can I change the app language?",
      faq_a5:
        "Yes, go to Settings → Language and choose from English, Hindi, or Kannada.",
      
      save: "Save",
      saving: "Saving...",
      profileUpdated: "Profile updated!",
    },
  },
  hi: {
    translation: {
      home: "होम",
      learning: "सीखना",
      sign: "संकेत",
      profile: "प्रोफ़ाइल",
      faq: "सामान्य प्रश्न",
      settings: "सेटिंग्स",
      logout: "लॉग आउट",
      hello: "नमस्ते",

      namaste: "नमस्ते",
      searchPlaceholder: "पाठ खोजें और संकेत देखें...",
      videoNotFound: "वीडियो नहीं मिला",
      learningHeader: "यहाँ नई चीज़ें सीखें",
      signTitle: "हाथ संकेत से टेक्स्ट",
      signDescription: "हाथ के संकेतों को रियल टाइम में अक्षरों में बदलें।",
      start: "शुरू करें",
      stop: "रोकें",
      prediction: "पहचान",
      greetings: "अभिवादन",
      alphabets: "वर्णमाला",
      numbers: "संख्याएँ",
      feelings: "भावनाएँ",
      illness: "बीमारी",
      bodyparts: "शरीर के अंग",
      clothes: "कपड़े",
      food: "भोजन",

      changeLanguage: "भाषा बदलें",
      changeTheme: "थीम बदलें",
      changeFontSize: "फ़ॉन्ट आकार बदलें",
      light: "हल्का",
      dark: "गहरा",
      small: "छोटा",
      medium: "मध्यम",
      large: "बड़ा",

      // FAQ translations
      faq_q1: "SignMate क्या है?",
      faq_a1:
        "SignMate एक लर्निंग ऐप है जो उपयोगकर्ताओं को भारतीय सांकेतिक भाषा को वीडियो और इंटरैक्टिव लेसन के माध्यम से समझने में मदद करता है।",

      faq_q2: "क्या मुझे अकाउंट बनाना होगा?",
      faq_a2:
        "हाँ, आपको ईमेल और पासवर्ड से साइन अप करना होगा ताकि आप लेसन और पर्सनलाइज़्ड फीचर्स का उपयोग कर सकें।",

      faq_q3: "मैं वर्णमाला कैसे सीख सकता हूँ?",
      faq_a3: "लर्निंग टैब पर जाएँ, 'वर्णमाला' चुनें और A से Z तक वीडियो देखें।",

      faq_q4: "'संकेत' टैब किस लिए है?",
      faq_a4:
        "'संकेत' टैब आपको संकेत करने देता है (जैसे वर्णमाला, संख्याएँ और सामान्य शब्द) और उन्हें टेक्स्ट में बदलता है।",

      faq_q5: "क्या मैं ऐप की भाषा बदल सकता हूँ?",
      faq_a5:
        "हाँ, सेटिंग्स → भाषा पर जाएँ और अंग्रेज़ी, हिंदी या कन्नड़ में से चुनें।",
      save: "सहेजें",
      saving: "सहेजा जा रहा है...",
      profileUpdated: "प्रोफ़ाइल अपडेट हो गई!",
    },
  },
  kn: {
    translation: {
      home: "ಮುಖಪುಟ",
      learning: "ಕಲಿಕೆ",
      sign: "ಸಂಕೇತ",
      profile: "ಪ್ರೊಫೈಲ್",
      faq: "ಪ್ರಶ್ನೆಗಳು",
      settings: "ಸಂಯೋಜನೆಗಳು",
      logout: "ಲಾಗ್ ಔಟ್",
      hello: "ಹಲೋ",

      namaste: "ನಮಸ್ತೆ",
      searchPlaceholder: "ಪಠ್ಯವನ್ನು ಹುಡುಕಿ ಮತ್ತು ಸಂಕೇತವನ್ನು ನೋಡಿ...",
      videoNotFound: "ವೀಡಿಯೊ ಕಂಡುಬಂದಿಲ್ಲ",
      learningHeader: "ಇಲ್ಲಿ ಹೊಸ ವಿಷಯಗಳನ್ನು ಕಲಿಯಿರಿ",
      signTitle: "ಸಂಕೇತದಿಂದ ಪಠ್ಯ",
      signDescription: "ಕೈ ಸಂಕೇತಗಳನ್ನು ನಿಜ ಸಮಯದಲ್ಲಿ ಅಕ್ಷರ ಮತ್ತು ಪದಗಳಿಗೆ ಪರಿವರ್ತಿಸಿ.",
      start: "ಪ್ರಾರಂಭಿಸಿ",
      stop: "ನಿಲ್ಲಿಸಿ",
      prediction: "ಅನುವಾದ",
      greetings: "ಅಭಿವಂದನೆಗಳು",
      alphabets: "ಅಕ್ಷರಮಾಲೆ",
      numbers: "ಸಂಖ್ಯೆಗಳು",
      feelings: "ಭಾವನೆಗಳು",
      illness: "ಅನಾರೋಗ್ಯ",
      bodyparts: "ದೇಹದ ಭಾಗಗಳು",
      clothes: "ಬಟ್ಟೆಗಳು",
      food: "ಆಹಾರ",

      changeLanguage: "ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಿ",
      changeTheme: "ಥೀಮ್ ಬದಲಾಯಿಸಿ",
      changeFontSize: "ಅಕ್ಷರ ಗಾತ್ರವನ್ನು ಬದಲಾಯಿಸಿ",
      light: "ಲಘು",
      dark: "ಗಾಢ",
      small: "ಚಿಕ್ಕದು",
      medium: "ಮಧ್ಯಮ",
      large: "ದೊಡ್ಡದು",

      // FAQ translations
      faq_q1: "SignMate ಎಂದರೇನು?",
      faq_a1:
        "SignMate ಒಂದು ಕಲಿಕೆಯ ಅಪ್ಲಿಕೇಶನ್ ಆಗಿದ್ದು, ಇದು ಬಳಕೆದಾರರಿಗೆ ಭಾರತೀಯ ಸಂಜ್ಞಾ ಭಾಷೆಯನ್ನು ವೀಡಿಯೊ ಮತ್ತು ಇಂಟರಾಕ್ಟಿವ್ ಪಾಠಗಳ ಮೂಲಕ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",

      faq_q2: "ನಾನು ಖಾತೆ ತೆರೆಯಬೇಕೆ?",
      faq_a2:
        "ಹೌದು, ಪಾಠಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಪ್ರವೇಶಿಸಲು ನೀವು ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್ವರ್ಡ್‌ನೊಂದಿಗೆ ಸೈನ್ ಅಪ್ ಮಾಡಬೇಕು.",

      faq_q3: "ನಾನು ಅಕ್ಷರಮಾಲೆಯನ್ನು ಹೇಗೆ ಕಲಿಯಬಹುದು?",
      faq_a3:
        "ಲರ್ನಿಂಗ್ ಟ್ಯಾಬ್‌ಗೆ ಹೋಗಿ, 'ಅಕ್ಷರಮಾಲೆ' ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು A ರಿಂದ Z ವರೆಗೆ ವೀಡಿಯೊಗಳನ್ನು ನೋಡಿ.",

      faq_q4: "'ಸಂಕೇತ' ಟ್ಯಾಬ್ ಏಕೆ?",
      faq_a4:
        "'ಸಂಕೇತ' ಟ್ಯಾಬ್ ನಿಮಗೆ ಸಂಜ್ಞೆಗಳನ್ನು (ಅಕ್ಷರಮಾಲೆ, ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಸಾಮಾನ್ಯ ಪದಗಳು) ಮಾಡಲು ಅವಕಾಶ ನೀಡುತ್ತದೆ ಮತ್ತು ಅವನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸುತ್ತದೆ.",

      faq_q5: "ನಾನು ಆಪ್ ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಬಹುದೇ?",
      faq_a5:
        "ಹೌದು, ಸೆಟ್ಟಿಂಗ್‌ಗಳು → ಭಾಷೆ ಗೆ ಹೋಗಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಅಥವಾ ಕನ್ನಡ ಆಯ್ಕೆಮಾಡಿ.",
      save: "ಉಳಿಸಿ",
      saving: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
      profileUpdated: "ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲಾಗಿದೆ!",
    },
  },
};

// Initialize i18n
i18n.use(initReactI18next).init({
  resources,
  lng: "en", // default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false, // React already escapes
  },
});

export default i18n;
