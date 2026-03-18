export const LANG = {
  current: "ar",
  translations: {
    ar: { subtitle: "ابحث واختر حرف لتبدأ التعلم" },
    en: { subtitle: "Search and choose a letter to start learning" },
    de: { subtitle: "Suche und wähle einen Buchstaben zum Lernen" }
  },
  t(key) { return this.translations[this.current][key] || key; }
};