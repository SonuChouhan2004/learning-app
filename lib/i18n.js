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

      prev: "Prev",
      next: "Next",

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

    

      // In resources.en.translation:
words: {
  // Alphabets
  a: "A", b: "B", c: "C", d: "D", e: "E", f: "F", g: "G", h: "H", i: "I", j: "J",
  k: "K", l: "L", m: "M", n: "N", o: "O", p: "P", q: "Q", r: "R", s: "S", t: "T",
  u: "U", v: "V", w: "W", x: "X", y: "Y", z: "Z",

  // Bodyparts
  chest: "Chest", ear: "Ear", eye: "Eye", eyebrow: "Eyebrow", face: "Face", 
  fingers: "Fingers", forehead: "Forehead", hair: "Hair", hand: "Hand",
  head: "Head", leg: "Leg", lips: "Lips", mouth: "Mouth", neck: "Neck",
  nose: "Nose", skin: "Skin", stomach: "Stomach", teeth: "Teeth", tongue: "Tongue",

  // Commonwears
  blouse: "Blouse", coat: "Coat", gown: "Gown", jeans: "Jeans",
  rain_coat: "Rain Coat", salwar_kameez: "Salwar Kameez", saree: "Saree",
  shirt: "Shirt", shorts: "Shorts", singlet: "Singlet",
  sweater: "Sweater", t_shirt: "T-Shirt",

  // Feelings
  anxious: "Anxious", ashamed: "Ashamed", bashful: "Bashful", confident: "Confident",
  crazy: "Crazy", indifferent: "Indifferent", jealous: "Jealous",
  suspicious: "Suspicious", withdrawn: "Withdrawn",

  // Food
  breakfast: "Breakfast", chapathi: "Chapathi", dinner: "Dinner", idly: "Idly",
  lunch: "Lunch", non_vegetarian_food: "Non Vegetarian Food", snacks: "Snacks",
  vada: "Vada", vegetarian_food: "Vegetarian Food",

  // Greetings
  good_afternoon: "Good Afternoon", good_bye: "Good Bye", good_morning: "Good Morning",
  good_night: "Good Night", hello: "Hello", hi: "Hi", namaste: "Namaste",
  see_you_again: "See You Again", see_you_tomorrow: "See You Tomorrow",
  thank_you: "Thank You",

  // Illness
  asthma: "Asthma", back_pain: "Back Pain", diabetes: "Diabetes",
  diarrhea: "Diarrhea", dizziness: "Dizziness", fever: "Fever", flu: "Flu",
  head_ache: "Head Ache", heart_attack: "Heart Attack", hiv: "HIV",
  itch: "Itch", shoulder_pain: "Shoulder Pain", swell: "Swell", tooth_ache: "Tooth Ache",

  // Numbers (keep as strings)
  "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8", "9": "9",
  "10": "10", "11": "11", "12": "12", "13": "13", "14": "14", "15": "15",
  "25": "25", "50": "50", "100": "100", "1000": "1000", "10000": "10000",
  "100000": "100000", "1000000": "1000000", "10000000": "10000000",
  "100000000": "100000000",
}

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

      prev: "पिछला",
      next: "अगला",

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

      words:
      {
        // Alphabets
  a: "A", b: "B", c: "C", d: "D", e: "E", f: "F", g: "G", h: "H", i: "I", j: "J",
  k: "K", l: "L", m: "M", n: "N", o: "O", p: "P", q: "Q", r: "R", s: "S", t: "T",
  u: "U", v: "V", w: "W", x: "X", y: "Y", z: "Z",

  "chest": "छाती", "ear": "कान", "eye": "आँख", "eyebrow": "भौंह", "face": "चेहरा",
  "fingers": "उंगलियाँ", "forehead": "माथा", "hair": "बाल", "hand": "हाथ",
  "head": "सिर", "leg": "टांग", "lips": "होठ", "mouth": "मुंह", "neck": "गरदन",
  "nose": "नाक", "skin": "त्वचा", "stomach": "पेट", "teeth": "दांत", "tongue": "जीभ",

  "blouse": "ब्लाउज", "coat": "कोट", "gown": "गाउन", "jeans": "जीन्स", "rain_coat": "रेनकोट",
  "salwar_kameez": "सलवार कमीज़", "saree": "साड़ी", "shirt": "शर्ट", "shorts": "शॉर्ट्स",
  "singlet": " बनियान", "sweater": "स्वेटर", "t_shirt": "टी-शर्ट",

  "anxious": "चिंतित", "ashamed": "शर्मिंदा", "bashful": "संकोची", "confident": "आत्मविश्वासी",
  "crazy": "पागल", "indifferent": "उदासीन", "jealous": "ईर्ष्यालु",
  "suspicious": "संदेहास्पद", "withdrawn": "अलग-थलग",

  "breakfast": "नाश्ता", "chapathi": "चपाती", "dinner": "रात का खाना", "idly": "इडली",
  "lunch": "दोपहर का खाना", "non_vegetarian_food": "मांसाहारी भोजन", "snacks": "नाश्ता",
  "vada": "वड़ा", "vegetarian_food": "शाकाहारी भोजन",

  "good_afternoon": "शुभ अपराह्न", "good_bye": "अलविदा", "good_morning": "सुप्रभात",
  "good_night": "शुभ रात्रि", "hello": "नमस्ते", "hi": "हाय", "namaste": "नमस्ते",
  "see_you_again": "फिर मिलेंगे", "see_you_tomorrow": "कल मिलते हैं",
  "thank_you": "धन्यवाद",

  "asthma": "दमा", "back_pain": "पीठ दर्द", "diabetes": "मधुमेह",
  "diarrhea": "दस्त", "dizziness": "चक्कर", "fever": "बुखार", "flu": "फ़्लू",
  "head_ache": "सिर दर्द", "heart_attack": "दिल का दौरा", "hiv": "एचआईवी", "itch": "खुजली",
  "shoulder_pain": "कंधे का दर्द", "swell": "सूजन", "tooth_ache": "दांत दर्द",

  // Numbers (keep as strings)
  "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8", "9": "9",
  "10": "10", "11": "11", "12": "12", "13": "13", "14": "14", "15": "15",
  "25": "25", "50": "50", "100": "100", "1000": "1000", "10000": "10000",
  "100000": "100000", "1000000": "1000000", "10000000": "10000000",
  "100000000": "100000000",
}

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

      prev: "ಹಿಂದಿನದು",
      next: "ಮುಂದಿನದು",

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

      words:
      {
        // Alphabets
  a: "A", b: "B", c: "C", d: "D", e: "E", f: "F", g: "G", h: "H", i: "I", j: "J",
  k: "K", l: "L", m: "M", n: "N", o: "O", p: "P", q: "Q", r: "R", s: "S", t: "T",
  u: "U", v: "V", w: "W", x: "X", y: "Y", z: "Z",

  "chest": "ಬುಚ್", "ear": "ಕಿವಿ", "eye": "ಕಣ್ಣು", "eyebrow": "ಭ್ರೂ", "face": "ಮುಖ",
  "fingers": "ಬೆರಳುಗಳು", "forehead": "ನಲಿಗೆ", "hair": "ಕೂದಲು", "hand": "ಕೈ",
  "head": "ತಲೆ", "leg": "ಕಾಲು", "lips": "ತುಟಿಗಳು", "mouth": "ಬಾಯಿ", "neck": "ಕತ್ತು",
  "nose": "ಮೂಗು", "skin": "ಚರ್ಮ", "stomach": "ಹೊಟ್ಟೆ", "teeth": "ಹಲ್ಲುಗಳು", "tongue": "ಜಿಹ್ವೆ",

  "blouse": "ಬ್ಲೌಸ್", "coat": "ಕೋಟ್", "gown": "ಗೌನ್", "jeans": "ಜೀನ್ಸ್", "rain_coat": "ರೇನ್ ಕೋಟ್",
  "salwar_kameez": "ಸಲವಾರ್ ಕಮೀಝ್", "saree": "ಸೀರೆ", "shirt": "ಶರ್ಟ್", "shorts": "ಶಾರ್ಟ್ಸ್",
  "singlet": "ಬನಿಯಾನ್", "sweater": "ಸ್ವೆಟರ್", "t_shirt": "ಟಿ-ಶರ್ಟ್",

  "anxious": "ಚಿಂತೆಗೊಂಡ", "ashamed": "ಲಜ್ಜೆಪಟ್ಟ", "bashful": "ಸಂಕೋಚದ", "confident": "ಆತ್ಮವಿಶ್ವಾಸಿ",
  "crazy": "ಹುಚ್ಚು", "indifferent": "ಉದಾಸೀನ", "jealous": "ಹೊರಸರ", "suspicious": "ಸಂದೇಹಾಸ್ಪದ",
  "withdrawn": "ಒಂಟಿಗ",

  "breakfast": "ಉಪಾಹಾರ", "chapathi": "ಚಪಾತಿ", "dinner": "ರಾತ್ರಿಯ ಊಟ", "idly": "ಇಡ್ಲಿ",
  "lunch": "ಮಧ್ಯಾಹ್ನದ ಊಟ", "non_vegetarian_food": "ಅಮಿಸ", "snacks": "ತಿಂಡಿ",
  "vada": "ವಡೆ", "vegetarian_food": "ಸಸ್ಯಾಹಾರಿ ಆಹಾರ",

  "good_afternoon": "ಶುಭ ಮಧ್ಯಾಹ್ನ", "good_bye": "ವಿದಾಯ", "good_morning": "ಶುಭೋದಯ",
  "good_night": "ಶುಭ ರಾತ್ರಿ", "hello": "ಹಲೋ", "hi": "ಹೈ", "namaste": "ನಮಸ್ಕಾರ",
  "see_you_again": "ಮತ್ತೆ ಸಂಭ್ರಮಿಸೋಣ", "see_you_tomorrow": "ನಾಳೆ ಭೇಟಿಯಾಗೋಣ",
  "thank_you": "ಧನ್ಯವಾದಗಳು",

  "asthma": "ಆಸ್ತಮಾ", "back_pain": "ಬೆನ್ನಿನ ನೋವು", "diabetes": "ಡಯಾಬಿಟಿಸ್",
  "diarrhea": "ಜಲದೋಶ", "dizziness": "ತಲೆಸುತ್ತು", "fever": "ಜ್ವರ", "flu": "ಪ್ರಮೇಹ",
  "head_ache": "ತಲೆ ನೋವು", "heart_attack": "ಹೃದಯಾಘಾತ", "hiv": "ಹೆಚ್‌ಐವಿ", "itch": "ಖಜ್ಜಳಿ",
  "shoulder_pain": "ಮೊಣಕಾಲು ನೋವು", "swell": "ಊತ", "tooth_ache": "ಹಲ್ಲಿನ ನೋವು",
  
  // Numbers (keep as strings)
  "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "7": "7", "8": "8", "9": "9",
  "10": "10", "11": "11", "12": "12", "13": "13", "14": "14", "15": "15",
  "25": "25", "50": "50", "100": "100", "1000": "1000", "10000": "10000",
  "100000": "100000", "1000000": "1000000", "10000000": "10000000",
  "100000000": "100000000",
}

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
