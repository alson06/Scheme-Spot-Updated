// frontend/src/services/translator.js

const translationCache = {};

export async function translateClientText(text, targetLang) {
  if (!text || targetLang === 'en') return text;
  
  const cacheKey = `${targetLang}_${text.trim()}`;
  if (translationCache[cacheKey]) {
    return translationCache[cacheKey];
  }

  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLang}`
    );
    const data = await res.json();
    if (data?.responseData?.translatedText) {
      const translated = data.responseData.translatedText;
      translationCache[cacheKey] = translated;
      return translated;
    }
  } catch (err) {
    console.warn(`Translation to ${targetLang} failed:`, err);
  }

  return text;
}