# Acil Durum Tahliye ve Yönlendirme Sistemi

Okul ortamı için **tek bilgisayarda, internetten bağımsız** çalışan acil durum
sesli yönlendirme uygulaması. 16:9 yatay, düz (flat) tasarım, koyu/açık mod.

Herhangi bir okul yazılımına, MEBBİS'e veya başka bir sisteme entegre edilmez;
bağımsız, statik bir web uygulamasıdır (Offline-first / PWA).

## Çalıştırma

**Canlı yayın (GitHub Pages):** <https://alpampa.github.io/acil-durum-tahliye/>

```bash
npm install
npm run dev      # geliştirme
npm run build    # üretim derlemesi
npm run preview  # üretim çıktısını yerel olarak sunma
npm test         # veri + bileşen testleri
```

## İki çalışma modu

| Mod | Renk | Ses | Tetikleme |
| --- | --- | --- | --- |
| 🔵 TATBİKAT | Mavi | A (Standart AI) / B (Klonlanmış Ses) | Kaydırarak onayla |
| 🔴 GERÇEK ACİL DURUM | Kırmızı | ONAYLI SES (`approved`) | Basılı tutarak (3 sn) |

Gerçek acil durumda **A/B ses seçimi yoktur**; sistem otomatik olarak senaryo ×
dil bazında onaylanmış yerel sesi kullanır.

## Yapı

```text
src/
  main.jsx                          # Giriş noktası + service worker
  App.jsx                           # Uygulama kabuğu
  components/EmergencyPanel.jsx     # Ana panel
  hooks/useAudioLoop.js             # Ses + akustik filtre (high-pass)
  data/scenarios.jsx                # Senaryolar + adımlar (TR/EN/DE)
  data/audioMap.js                  # Ses Haritası (AudioMap)
  services/system.js                # Dosya kontrolü + log dışa aktarma
  styles/emergency.css
public/audio/emergency/...          # standard / cloned / approved
public/audio/siren/...              # AFAD ikaz alarm işaretleri
public/manifest.webmanifest         # PWA manifest
public/sw.js                        # Offline-first service worker
```

## Temel mimari

- **Ses zinciri:** `source -> highPass -> gain -> destination`
  (BiquadFilterNode, 150 Hz high-pass — kesin standart değildir; gerçek hoparlör
  testinden sonra `useAudioLoop({ highPassFreq })` ile ayarlanabilir).
- **Ses Haritası (AudioMap):** Her senaryo için A/B/approved dosyaları dil bazında
  tek yerden (`src/data/audioMap.js`) yönetilir. Onaylanmamış sesler GERÇEK ACİL
  DURUM modunda tetiklenemez.
- **Stepper:** Senaryo bazlı 4 aşamalı akış; ses hangi aşamadaysa o kutu aktif.
  (Örn. Yangın: Durum → Eylem → Yön → Toplanma; Deprem: Dur → Kapan → Tutun → Tahliye)
- **Dil:** TR (varsayılan) / EN / DE. Metinler ve sesler statik dosyalardan gelir.
- **Offline:** Harici API/internet kullanılmaz. TATBİKAT TTS veya yerel dosya ile,
  LIVE yalnızca onaylı yerel ses ile çalışır.
- **Güvenli başlangıç:** Uygulama her açılışta "ACİL DURUM AKTİF DEĞİL" durumunda başlar.
- **Olay kaydı:** Tarih, saat, mod, senaryo, ses, operatör, başlangıç/bitiş (`localStorage`).

## Güvenlik notu

Bu sistem, mevcut okul güvenlik ve alarm prosedürlerini **destekleyen** bir sesli
yönlendirme sistemidir; resmî yangın alarm sisteminin yerine geçmez.
