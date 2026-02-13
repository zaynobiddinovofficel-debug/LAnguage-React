import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import english from "./Language/english.json";
import spanish from "./Language/spanish.json";
import russian from "./Language/russian.json";
import korean from "./Language/korean.json";
import uzbek from "./Language/uzbek.json";
import turkish from "./Language/turkish.json";
import chinese from "./Language/chinese.json";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: english },
    es: { translation: spanish },
    ru: { translation: russian },
    ko: { translation: korean },
    uz: { translation: uzbek },
    tr: { translation: turkish },
    zh: { translation: chinese },
  },
  lng: "uz",        
  fallbackLng: "uz",
  interpolation: {
    escapeValue: false, 
  },
});

export default i18n;
