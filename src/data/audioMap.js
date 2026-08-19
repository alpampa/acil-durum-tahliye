// Ses Haritası (AudioMap) — Acil Durum Tahliye ve Yönlendirme Sistemi.
//
// Senaryo × dil × ses varyantı eşlemesi tek kaynaktan yönetilir:
//   standard : A — Standart Yapay Zekâ (TTS) sesi
//   cloned   : B — Klonlanmış ses
//   approved :     Gerçek acil durumda kullanılan onaylı yerel ses
//
// Değerler statik dosya yollarıdır (BASE_URL tabanlı; GitHub Pages alt dizin uyumlu).
// `null` o varyant için henüz dosya bulunmadığını ifade eder. Sistem YENİ ses
// ÜRETMEZ; yalnızca mevcut statik dosyaları kullanır. A/B ses seçimi yalnızca
// TATBİKAT modunda anlamlıdır.
const BASE = import.meta.env.BASE_URL || '/';

export const AUDIO_MAP = {
  fire: {
    tr: {
      standard: `${BASE}audio/emergency/fire/standard.mp3`,
      cloned: `${BASE}audio/emergency/fire/cloned.mp3`,
      approved: null,
    },
    en: { standard: null, cloned: null, approved: null },
    de: { standard: null, cloned: null, approved: null },
  },
  quake: {
    tr: { standard: null, cloned: null, approved: null },
    en: { standard: null, cloned: null, approved: null },
    de: { standard: null, cloned: null, approved: null },
  },
  evacuate: {
    tr: { standard: null, cloned: null, approved: null },
    en: { standard: null, cloned: null, approved: null },
    de: { standard: null, cloned: null, approved: null },
  },
  lockdown: {
    tr: { standard: null, cloned: null, approved: null },
    en: { standard: null, cloned: null, approved: null },
    de: { standard: null, cloned: null, approved: null },
  },
  medical: {
    tr: { standard: null, cloned: null, approved: null },
    en: { standard: null, cloned: null, approved: null },
    de: { standard: null, cloned: null, approved: null },
  },
  allclear: {
    tr: { standard: null, cloned: null, approved: null },
    en: { standard: null, cloned: null, approved: null },
    de: { standard: null, cloned: null, approved: null },
  },
};

// Belirli bir senaryo × dil için ses varyantının dosya yolunu döndürür.
export function getAudioVariant(scenarioId, lang, variant = 'standard') {
  const langMap = AUDIO_MAP[scenarioId] && AUDIO_MAP[scenarioId][lang];
  if (!langMap) return null;
  return langMap[variant] != null ? langMap[variant] : null;
}

// Belirli bir senaryo × dil için mevcut (dosyası tanımlı) ses sayısı.
export function countReadyVariants(scenarioId, lang) {
  const langMap = AUDIO_MAP[scenarioId] && AUDIO_MAP[scenarioId][lang];
  if (!langMap) return 0;
  return Object.values(langMap).filter((v) => v != null).length;
}
