# Acil Durum Ses Dosyaları

Bu klasör, uygulamanın **internetten bağımsız (offline)** çalışması için yerel
ses dosyalarını içerir.

## Yapı

```text
audio/emergency/<senaryo>/standard.wav   -> A — Standart Yapay Zekâ Sesi (TATBİKAT)
audio/emergency/<senaryo>/cloned.wav     -> B — Klonlanmış Ses (TATBİKAT)
audio/emergency/<senaryo>/approved.wav   -> ONAYLI SES (GERÇEK ACİL DURUM / LIVE)
```

Senaryo kimlikleri: `fire`, `quake`, `evacuate`, `lockdown`, `medical`.

## Kurallar

- **LIVE modu yalnızca `approved.wav` mevcutsa çalışır.**
- `approved.wav` yoksa uygulama **"Onaylanmış acil durum sesi henüz hazır değil"**
  uyarısı gösterir ve LIVE modunu başlatmaz. Güvenlik gereği demo ses,
  gerçek acil durum gibi oynatılmaz.
- **TATBİKAT modu**, WAV dosyaları henüz yoksa Web Speech API (TTS) ile
  yerel/offline olarak çalışmaya devam eder.
- Gerçek acil durumda harici TTS API, internet veya canlı yapay zekâ üretimi
  kullanılmaz; yalnızca önceden hazırlanmış ve onaylanmış `approved.wav` kullanılır.
