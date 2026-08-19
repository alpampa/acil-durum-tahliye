// TTS Servisi — dinamik ses üretimi (ElevenLabs + yedek şablonlar).
//
// Statik mp3 dosyalarından farklı olarak, kullanıcının yazdığı anons metnini
// gerçek zamanlı olarak seslendirir. Şimdilik API anahtarı YER TUTUCUDUR;
// `isTtsConfigured()` false dönene kadar çağrı tarafı tarayıcının yerleşik
// speechSynthesis sesine düşer (fallback). Anahtar girildiğinde akış otomatik
// olarak bu servise geçer — arayüz değişikliği gerekmez.

const API_KEY = 'API_KEY_BURAYA_GELECEK'; // ← geliştirici kendi ElevenLabs anahtarını buraya yazar

// ElevenLabs ses kimlikleri.
//   standard: ElevenLabs hesabında hazır gelen çok dilli (multilingual) ses.
//   cloned  : kullanıcının VoiceLab (ses klonlama) sayfasından kopyaladığı Voice ID.
const ELEVENLABS_STANDARD_VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel (multilingual v2)
const ELEVENLABS_CLONED_VOICE_ID = 'KLONLANMIS_SES_ID_BURAYA'; // ← klonlanmış Voice ID
const ELEVENLABS_MODEL_ID = 'eleven_multilingual_v2';
const ELEVENLABS_ENDPOINT = 'https://api.elevenlabs.io/v1/text-to-speech/';

export const TTS_SOURCES = ['standard', 'cloned'];

// API anahtarı gerçek bir değerle değiştirilmiş mi? (yer tutucu değilse)
export function isTtsConfigured() {
  return Boolean(API_KEY) && API_KEY !== 'API_KEY_BURAYA_GELECEK';
}

// 'standard' | 'cloned' → ElevenLabs Voice ID.
export function getVoiceId(source) {
  return source === 'cloned' ? ELEVENLABS_CLONED_VOICE_ID : ELEVENLABS_STANDARD_VOICE_ID;
}

// Metni ElevenLabs'a gönderir; üretilen sesi ArrayBuffer olarak döndürür.
// Anahtar yoksa veya istek başarısız olursa hata fırlatır → çağıran fallback yapar.
export async function synthesizeSpeech({ text, source = 'standard', stability = 0.45, similarityBoost = 0.8, style = 0.4 }) {
  if (!isTtsConfigured()) {
    throw new Error('TTS_API_KEY_NOT_CONFIGURED');
  }
  const voiceId = getVoiceId(source);
  const res = await fetch(`${ELEVENLABS_ENDPOINT}${voiceId}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: ELEVENLABS_MODEL_ID,
      voice_settings: {
        stability,
        similarity_boost: similarityBoost,
        style,
      },
    }),
  });
  if (!res.ok) throw new Error(`TTS_API_ERROR_${res.status}`);
  return await res.arrayBuffer();
}

// OpenAI TTS yedeği — ElevenLabs yerine OpenAI kullanılacaksa:
// export async function synthesizeOpenAI({ text, voice = 'alloy' }) {
//   if (!isTtsConfigured()) throw new Error('TTS_API_KEY_NOT_CONFIGURED');
//   const res = await fetch('https://api.openai.com/v1/audio/speech', {
//     method: 'POST',
//     headers: { Authorization: `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
//     body: JSON.stringify({ model: 'gpt-4o-mini-tts', voice, input: text }),
//   });
//   if (!res.ok) throw new Error(`TTS_OPENAI_ERROR_${res.status}`);
//   return await res.arrayBuffer();
// }
