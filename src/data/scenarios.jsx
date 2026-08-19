import React from 'react';
import { AUDIO_MAP } from './audioMap';

// GitHub Pages alt dizin uyumluluğu: tüm statik yollar BASE_URL tabanlıdır.
const BASE = import.meta.env.BASE_URL || '/';

function Icon({ children, strokeWidth = 2 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

// Tüm piktogramlar tek kaynaktan yönetilir.
export const icons = {
  megaphone: (
    <Icon>
      <path d="m3 11 18-5v12L3 14v-3z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </Icon>
  ),
  flame: (
    <Icon>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </Icon>
  ),
  activity: (
    <Icon>
      <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
    </Icon>
  ),
  lock: (
    <Icon>
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </Icon>
  ),
  door: (
    <Icon>
      <path d="M13 4h3a2 2 0 0 1 2 2v14" />
      <path d="M2 20h3" />
      <path d="M13 20h9" />
      <path d="M10 12v.01" />
      <path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.562Z" />
    </Icon>
  ),
  cross: (
    <Icon>
      <path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h5v5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z" />
    </Icon>
  ),
  flask: (
    <Icon>
      <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
      <path d="M8.5 2h7" />
      <path d="M7 16h10" />
    </Icon>
  ),
  // Stepper adım ikonları
  situation: (
    <Icon>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </Icon>
  ),
  action: (
    <Icon>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </Icon>
  ),
  direction: (
    <Icon>
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </Icon>
  ),
  assembly: (
    <Icon>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </Icon>
  ),
  check: (
    <Icon>
      <path d="M20 6 9 17l-5-5" />
    </Icon>
  ),
  shield: (
    <Icon>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    </Icon>
  ),
  volume: (
    <Icon>
      <path d="M11 4.7 6.5 8H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.5l4.5 3.3a1 1 0 0 0 1.6-.8V5.5a1 1 0 0 0-1.6-.8z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 6a9 9 0 0 1 0 12" />
    </Icon>
  ),
  mic: (
    <Icon>
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" x2="12" y1="19" y2="22" />
    </Icon>
  ),
  sun: (
    <Icon>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </Icon>
  ),
  moon: (
    <Icon>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </Icon>
  ),
  globe: (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </Icon>
  ),
  settings: (
    <Icon>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  ),
};

export const LANGS = ['tr', 'en', 'de'];

// AFAD "ikaz alarm işaretleri" (sirenler). Efekt amaçlı DEĞİL; resmî standart
// uyarı sinyalleridir. Yalnızca anons öncesi kısa, bilgilendirici olarak çalınır.
export const SIRENS = {
  sari: {
    id: 'sari',
    file: `${BASE}audio/siren/sari_ikaz.mp3`,
    label: { tr: 'Sarı İkaz', en: 'Yellow Warning', de: 'Gelbe Warnung' },
    desc: {
      tr: 'Sürekli düz siren — tehlikeye hazır olun.',
      en: 'Continuous steady siren — prepare for danger.',
      de: 'Durchgehender Sirenenton — auf Gefahr vorbereiten.',
    },
  },
  kirmizi: {
    id: 'kirmizi',
    file: `${BASE}audio/siren/kirmizi_ikaz.mp3`,
    label: { tr: 'Kırmızı İkaz', en: 'Red Alarm', de: 'Roter Alarm' },
    desc: {
      tr: 'Yükselip alçalan siren — en yakın sığınağa gidin.',
      en: 'Wailing siren — go to the nearest shelter.',
      de: 'Auf- und abschwellende Sirene — nächsten Schutzraum aufsuchen.',
    },
  },
  siyah: {
    id: 'siyah',
    file: `${BASE}audio/siren/siyah_ikaz.mp3`,
    label: { tr: 'Siyah İkaz (CBRN)', en: 'Black Warning (CBRN)', de: 'Schwarze Warnung (CBRN)' },
    desc: {
      tr: 'Kesik kesik siren — kimyasal/biyolojik tehlike.',
      en: 'Intermittent siren — chemical/biological hazard.',
      de: 'Unterbrochene Sirene — chemische/biologische Gefahr.',
    },
  },
};

// Senaryolar: senaryo bazlı adımlar (Stepper) + dil bazlı metinler.
export const SCENARIOS = [
  {
    id: 'fire',
    type: 'fire',
    iconKey: 'flame',
    enabled: true,
    repeatInterval: 4200,
    stepTimes: [0, 3.5, 7, 10.5],
    siren: 'kirmizi',
    title: { tr: 'Yangın', en: 'Fire', de: 'Feuer' },
    steps: [
      {
        key: 'status',
        icon: 'situation',
        title: { tr: 'Durum', en: 'Situation', de: 'Lage' },
        text: {
          tr: 'Dikkat, binada yangın alarmı verilmiştir.',
          en: 'Attention, a fire alarm has been raised in the building.',
          de: 'Achtung, im Gebäude wurde Feueralarm ausgelöst.',
        },
      },
      {
        key: 'action',
        icon: 'action',
        title: { tr: 'Eylem', en: 'Action', de: 'Handlung' },
        text: {
          tr: 'Bulunduğunuz katı derhal ve sakin şekilde terk edin.',
          en: 'Leave the floor immediately and calmly.',
          de: 'Verlassen Sie das Stockwerk sofort und ruhig.',
        },
      },
      {
        key: 'direction',
        icon: 'direction',
        title: { tr: 'Yön', en: 'Direction', de: 'Richtung' },
        text: {
          tr: 'En yakın çıkış merdivenine yönelin, asansörleri kullanmayın.',
          en: 'Head to the nearest exit staircase; do not use the elevators.',
          de: 'Gehen Sie zur nächsten Treppe; benutzen Sie keine Aufzüge.',
        },
      },
      {
        key: 'assembly',
        icon: 'assembly',
        title: { tr: 'Toplanma Alanı', en: 'Assembly Area', de: 'Sammelplatz' },
        text: {
          tr: 'Batı otoparkındaki toplanma alanında bekleyin.',
          en: 'Wait at the assembly area in the west car park.',
          de: 'Warten Sie am Sammelplatz auf dem Westparkplatz.',
        },
      },
    ],
    audio: AUDIO_MAP.fire,
  },
  {
    id: 'quake',
    type: 'earthquake',
    iconKey: 'activity',
    enabled: true,
    repeatInterval: 4600,
    stepTimes: [0, 3.5, 7, 10.5],
    siren: 'kirmizi',
    title: { tr: 'Deprem', en: 'Earthquake', de: 'Erdbeben' },
    steps: [
      {
        key: 'status',
        icon: 'situation',
        title: { tr: 'Dur', en: 'Drop', de: 'Stopp' },
        text: {
          tr: 'Dikkat, deprem algılanmıştır. Hemen durun.',
          en: 'Attention, an earthquake has been detected. Stop immediately.',
          de: 'Achtung, ein Erdbeben wurde erkannt. Sofort anhalten.',
        },
      },
      {
        key: 'action',
        icon: 'action',
        title: { tr: 'Kapan', en: 'Cover', de: 'Schutz' },
        text: {
          tr: 'Sağlam bir masanın altına kapanın, başınızı ve boynunuzu koruyun.',
          en: 'Take cover under a sturdy table and protect your head and neck.',
          de: 'Gehen Sie unter einen stabilen Tisch in Deckung und schützen Sie Kopf und Nacken.',
        },
      },
      {
        key: 'direction',
        icon: 'direction',
        title: { tr: 'Tutun', en: 'Hold On', de: 'Festhalten' },
        text: {
          tr: 'Sarsıntı bitene kadar sıkıca tutunun.',
          en: 'Hold on firmly until the shaking stops.',
          de: 'Halten Sie sich fest, bis das Beben aufhört.',
        },
      },
      {
        key: 'assembly',
        icon: 'assembly',
        title: { tr: 'Tahliye', en: 'Evacuate', de: 'Evakuierung' },
        text: {
          tr: 'Sarsıntı bittikten sonra deprem toplanma alanına tahliye olun.',
          en: 'After the shaking stops, evacuate to the earthquake assembly area.',
          de: 'Evakuieren Sie nach dem Beben zum Erdbeben-Sammelplatz.',
        },
      },
    ],
    audio: AUDIO_MAP.quake,
  },
  {
    id: 'evacuate',
    type: 'evacuation',
    iconKey: 'door',
    enabled: true,
    repeatInterval: 4400,
    stepTimes: [0, 3.5, 7, 10.5],
    siren: 'sari',
    title: { tr: 'Genel Tahliye', en: 'General Evacuation', de: 'Allgemeine Evakuierung' },
    steps: [
      {
        key: 'status',
        icon: 'situation',
        title: { tr: 'Durum', en: 'Situation', de: 'Lage' },
        text: {
          tr: 'Dikkat, okulun genel tahliyesi başlamıştır.',
          en: 'Attention, the general evacuation of the school has begun.',
          de: 'Achtung, die allgemeine Evakuierung der Schule hat begonnen.',
        },
      },
      {
        key: 'action',
        icon: 'action',
        title: { tr: 'Eylem', en: 'Action', de: 'Handlung' },
        text: {
          tr: 'Eşyalarınızı bırakın ve sıraya geçin.',
          en: 'Leave your belongings and line up.',
          de: 'Lassen Sie Ihre Sachen zurück und stellen Sie sich an.',
        },
      },
      {
        key: 'direction',
        icon: 'direction',
        title: { tr: 'Yön', en: 'Direction', de: 'Richtung' },
        text: {
          tr: 'Öğretmeninizle en yakın tahliye çıkışına ilerleyin.',
          en: 'Proceed with your teacher to the nearest evacuation exit.',
          de: 'Gehen Sie mit Ihrer Lehrkraft zum nächsten Evakuierungsausgang.',
        },
      },
      {
        key: 'assembly',
        icon: 'assembly',
        title: { tr: 'Toplanma Alanı', en: 'Assembly Area', de: 'Sammelplatz' },
        text: {
          tr: 'Spor sahasındaki toplanma alanında sınıf listesine kaydolun.',
          en: 'Register with the class list at the assembly area on the sports field.',
          de: 'Melden Sie sich am Sammelplatz auf dem Sportplatz in der Klassenliste.',
        },
      },
    ],
    audio: AUDIO_MAP.evacuate,
  },
  {
    id: 'lockdown',
    type: 'lockdown',
    iconKey: 'lock',
    enabled: true,
    repeatInterval: 4300,
    stepTimes: [0, 3.5, 7, 10.5],
    siren: 'siyah',
    title: { tr: 'Kilitleme', en: 'Lockdown', de: 'Abriegelung' },
    steps: [
      {
        key: 'status',
        icon: 'situation',
        title: { tr: 'Durum', en: 'Situation', de: 'Lage' },
        text: {
          tr: 'Dikkat, acil kilitleme prosedürü başlatılmıştır.',
          en: 'Attention, an emergency lockdown procedure has been initiated.',
          de: 'Achtung, eine Notfall-Abriegelung wurde eingeleitet.',
        },
      },
      {
        key: 'action',
        icon: 'action',
        title: { tr: 'Eylem', en: 'Action', de: 'Handlung' },
        text: {
          tr: 'Bulunduğunuz sınıfın kapısını kilitleyin ve ışıkları kapatın.',
          en: 'Lock your classroom door and turn off the lights.',
          de: 'Schließen Sie die Klassenzimmertür ab und schalten Sie das Licht aus.',
        },
      },
      {
        key: 'direction',
        icon: 'direction',
        title: { tr: 'Yön', en: 'Direction', de: 'Richtung' },
        text: {
          tr: 'Pencerelerden uzak, kapıdan görünmeyen bir köşeye geçin.',
          en: 'Move to a corner away from windows and out of sight from the door.',
          de: 'Begeben Sie sich in eine Ecke, weg von Fenstern und von der Tür nicht sichtbar.',
        },
      },
      {
        key: 'assembly',
        icon: 'assembly',
        title: { tr: 'Toplanma Alanı', en: 'Assembly Area', de: 'Sammelplatz' },
        text: {
          tr: 'Sessiz kalın ve güvenli duyurusuna kadar yerinizde bekleyin.',
          en: 'Stay silent and remain in place until the all-clear.',
          de: 'Bleiben Sie still und warten Sie bis zur Entwarnung.',
        },
      },
    ],
    audio: AUDIO_MAP.lockdown,
  },
  {
    id: 'medical',
    type: 'medical',
    iconKey: 'cross',
    enabled: true,
    repeatInterval: 4000,
    stepTimes: [0, 3, 6, 9],
    siren: 'sari',
    title: { tr: 'Sağlık', en: 'Medical', de: 'Medizinisch' },
    steps: [
      {
        key: 'status',
        icon: 'situation',
        title: { tr: 'Durum', en: 'Situation', de: 'Lage' },
        text: {
          tr: 'Dikkat, tıbbi acil durum bildirilmiştir.',
          en: 'Attention, a medical emergency has been reported.',
          de: 'Achtung, ein medizinischer Notfall wurde gemeldet.',
        },
      },
      {
        key: 'action',
        icon: 'action',
        title: { tr: 'Eylem', en: 'Action', de: 'Handlung' },
        text: {
          tr: 'Hastanın yanında sakin bir kişi beklesin.',
          en: 'A calm person should stay with the patient.',
          de: 'Eine ruhige Person soll beim Patienten bleiben.',
        },
      },
      {
        key: 'direction',
        icon: 'direction',
        title: { tr: 'Yön', en: 'Direction', de: 'Richtung' },
        text: {
          tr: 'Okul hemşiresi ve ilk yardım ekibi olay yerine yönlendirilsin.',
          en: 'Direct the school nurse and first-aid team to the scene.',
          de: 'Die Schulkrankenschwester und das Erste-Hilfe-Team werden zum Ort geleitet.',
        },
      },
      {
        key: 'assembly',
        icon: 'assembly',
        title: { tr: 'Toplanma Alanı', en: 'Assembly Area', de: 'Sammelplatz' },
        text: {
          tr: 'Acil çıkış yollarını açık tutun ve sağlık ekibine yol gösterin.',
          en: 'Keep emergency exits clear and guide the medical team.',
          de: 'Halten Sie die Notausgänge frei und weisen Sie dem Team den Weg.',
        },
      },
    ],
    audio: AUDIO_MAP.medical,
  },
  {
    id: 'allclear',
    type: 'allclear',
    iconKey: 'check',
    enabled: true,
    repeatInterval: 3500,
    stepTimes: [0, 3, 6, 9],
    siren: null,
    title: { tr: 'Tehlike Geçti', en: 'All Clear', de: 'Entwarnung' },
    steps: [
      {
        key: 'status',
        icon: 'check',
        title: { tr: 'Durum', en: 'Situation', de: 'Lage' },
        text: {
          tr: 'Dikkat, tehlike geçti.',
          en: 'Attention, the danger has passed.',
          de: 'Achtung, die Gefahr ist vorüber.',
        },
      },
      {
        key: 'action',
        icon: 'action',
        title: { tr: 'Eylem', en: 'Action', de: 'Handlung' },
        text: {
          tr: 'Herkes normal düzenine dönebilir.',
          en: 'Everyone may return to their normal routine.',
          de: 'Alle können zum normalen Ablauf zurückkehren.',
        },
      },
      {
        key: 'direction',
        icon: 'direction',
        title: { tr: 'Yön', en: 'Direction', de: 'Richtung' },
        text: {
          tr: 'Gerekli durumlarda görevlilere bilgi verin.',
          en: 'Report any issues to the staff if necessary.',
          de: 'Melden Sie bei Bedarf Vorkommnisse dem Personal.',
        },
      },
      {
        key: 'assembly',
        icon: 'assembly',
        title: { tr: 'Toplanma Alanı', en: 'Assembly Area', de: 'Sammelplatz' },
        text: {
          tr: 'İş birliğiniz için teşekkür ederiz.',
          en: 'Thank you for your cooperation.',
          de: 'Vielen Dank für Ihre Mitarbeit.',
        },
      },
    ],
    audio: AUDIO_MAP.allclear,
  },
];

// Senaryo × dil onay manifesti (LIVE için approved ses yönetimi).
// status: 'approved' | 'pending'  ·  file: onaylı ses dosyası (yoksa null)
export const APPROVALS = {
  fire: {
    tr: { status: 'pending', file: null },
    en: { status: 'pending', file: null },
    de: { status: 'pending', file: null },
  },
  quake: {
    tr: { status: 'pending', file: null },
    en: { status: 'pending', file: null },
    de: { status: 'pending', file: null },
  },
  evacuate: {
    tr: { status: 'pending', file: null },
    en: { status: 'pending', file: null },
    de: { status: 'pending', file: null },
  },
  lockdown: {
    tr: { status: 'pending', file: null },
    en: { status: 'pending', file: null },
    de: { status: 'pending', file: null },
  },
  medical: {
    tr: { status: 'pending', file: null },
    en: { status: 'pending', file: null },
    de: { status: 'pending', file: null },
  },
  allclear: {
    tr: { status: 'pending', file: null },
    en: { status: 'pending', file: null },
    de: { status: 'pending', file: null },
  },
};

export function getScenario(id) {
  return SCENARIOS.find((s) => s.id === id) || null;
}

export function getApproval(scenarioId, lang) {
  const a = APPROVALS[scenarioId] && APPROVALS[scenarioId][lang];
  return a || { status: 'pending', file: null };
}

export function getSiren(id) {
  return SIRENS[id] || null;
}
