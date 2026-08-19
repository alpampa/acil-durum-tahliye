import { describe, it, expect } from 'vitest';
import { SCENARIOS, LANGS, SIRENS, getScenario, getApproval, icons } from '../src/data/scenarios';
import { AUDIO_MAP, getAudioVariant, countReadyVariants } from '../src/data/audioMap';

describe('SCENARIOS (veri bütünlüğü)', () => {
  it('en az 6 senaryo içerir', () => {
    expect(SCENARIOS.length).toBeGreaterThanOrEqual(6);
  });

  it('her senaryoda tüm dillerde başlık + 4 adım + geçerli ikonlar var', () => {
    for (const s of SCENARIOS) {
      for (const lang of LANGS) {
        expect(s.title[lang], `${s.id}.title.${lang}`).toBeTruthy();
      }
      expect(s.steps).toHaveLength(4);
      for (const step of s.steps) {
        for (const lang of LANGS) {
          expect(step.title[lang], `${s.id}.${step.key}.title.${lang}`).toBeTruthy();
          expect(step.text[lang], `${s.id}.${step.key}.text.${lang}`).toBeTruthy();
        }
        expect(icons[step.icon], `${s.id}.${step.key}.icon`).toBeTruthy();
      }
      expect(icons[s.iconKey], `${s.id}.iconKey`).toBeTruthy();
    }
  });

  it('her senaryoda stepTimes adım sayısı kadar ve sıralı zaman damgası içerir', () => {
    for (const s of SCENARIOS) {
      expect(s.stepTimes, `${s.id}.stepTimes`).toHaveLength(s.steps.length);
      expect(s.stepTimes[0], `${s.id}.stepTimes[0]`).toBe(0);
      for (let i = 1; i < s.stepTimes.length; i++) {
        expect(s.stepTimes[i], `${s.id}.stepTimes[${i}]`).toBeGreaterThan(s.stepTimes[i - 1]);
      }
    }
  });
});

describe('getScenario / getApproval', () => {
  it('getScenario doğru senaryoyu döndürür', () => {
    expect(getScenario('fire').id).toBe('fire');
    expect(getScenario('bilinmeyen')).toBeNull();
  });

  it('getApproval tüm senaryo × dil için durum döndürür', () => {
    for (const s of SCENARIOS) {
      for (const lang of LANGS) {
        const a = getApproval(s.id, lang);
        expect(['pending', 'approved']).toContain(a.status);
      }
    }
  });
});

describe('SIRENS (AFAD)', () => {
  it('3 siren var ve dosya yolları doğru', () => {
    expect(Object.keys(SIRENS)).toHaveLength(3);
    for (const s of Object.values(SIRENS)) {
      expect(s.file).toMatch(/^\/audio\/siren\/.+\.mp3$/);
    }
  });
});

describe('AUDIO_MAP (ses haritası)', () => {
  it('her senaryoda tr/en/de varyant haritası var', () => {
    for (const s of SCENARIOS) {
      expect(AUDIO_MAP[s.id], `${s.id} ses haritası`).toBeTruthy();
      for (const lang of LANGS) {
        const m = AUDIO_MAP[s.id][lang];
        expect(m, `${s.id}.${lang}`).toBeTruthy();
        expect(['standard', 'cloned', 'approved'].every((k) => k in m), `${s.id}.${lang} anahtarları`).toBe(true);
      }
    }
  });

  it('yangın A (standard) ve B (cloned) dosyaları statik mp3 olarak bağlı', () => {
    expect(AUDIO_MAP.fire.tr.standard).toMatch(/^\/audio\/emergency\/fire\/standard\.mp3$/);
    expect(AUDIO_MAP.fire.tr.cloned).toMatch(/^\/audio\/emergency\/fire\/cloned\.mp3$/);
  });

  it('getAudioVariant ve countReadyVariants çalışır', () => {
    expect(getAudioVariant('fire', 'tr', 'standard')).toMatch(/standard\.mp3$/);
    expect(getAudioVariant('fire', 'en', 'standard')).toBeNull();
    expect(countReadyVariants('fire', 'tr')).toBe(2);
    expect(countReadyVariants('quake', 'tr')).toBe(0);
  });
});
