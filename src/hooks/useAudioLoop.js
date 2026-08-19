import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useAudioLoop — ses çalma + akustik filtre kancası (V2).
 *
 * Sinyal zinciri (korunur): source -> highPass (BiquadFilterNode) -> gain -> destination
 * High-pass (150 Hz, ayarlanabilir) okul koridorlarındaki yankıyı/düşük frekansı azaltır.
 *
 * Üç ses modu:
 *   - A/B (TATBİKAT): yerel mp3 (standard/cloned) veya TTS yedeği.
 *   - LIVE (GERÇEK ACİL DURUM): senaryo × dil onaylı yerel dosya (approved).
 *   - Anlık Duyuru: TTS ile serbest metin.
 */

const DEFAULT_HIGHPASS_FREQ = 150;
const DEFAULT_GAIN = 0.7;
const BCP47 = { tr: 'tr-TR', en: 'en-US', de: 'de-DE' };

export function useAudioLoop({ highPassFreq = DEFAULT_HIGHPASS_FREQ, gain = DEFAULT_GAIN } = {}) {
  const ctxRef = useRef(null);
  const filterRef = useRef(null);
  const gainRef = useRef(null);
  const timerRef = useRef(null);
  const liveTimerRef = useRef(null);
  const liveSourceRef = useRef(null);
  const sourcesRef = useRef(new Set()); // ad-hoc tek seferlik kaynaklar (siren, önizleme…)
  const taskRef = useRef(null); // 'scenario' | 'siren' | 'announcement' | 'test' | 'preview' | null
  const [currentTask, setCurrentTask] = useState(null);

  const ensureContext = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();

      const highPass = ctx.createBiquadFilter();
      highPass.type = 'highpass';
      highPass.frequency.setValueAtTime(highPassFreq, ctx.currentTime);
      highPass.Q.setValueAtTime(0.7071, ctx.currentTime);

      const g = ctx.createGain();
      g.gain.setValueAtTime(gain, ctx.currentTime);

      highPass.connect(g);
      g.connect(ctx.destination);

      ctxRef.current = ctx;
      filterRef.current = highPass;
      gainRef.current = g;
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, [highPassFreq, gain]);

  // Tüm ses kaynaklarını ve zamanlayıcıları durdurur (görev durumunu değiştirmez).
  const stopInternal = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (liveTimerRef.current) {
      cancelAnimationFrame(liveTimerRef.current);
      liveTimerRef.current = null;
    }
    if (liveSourceRef.current) {
      try {
        liveSourceRef.current.stop();
      } catch (err) {
        /* noop */
      }
      liveSourceRef.current = null;
    }
    sourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch (err) {
        /* noop */
      }
    });
    sourcesRef.current.clear();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  const stop = useCallback(() => {
    stopInternal();
    taskRef.current = null;
    setCurrentTask(null);
  }, [stopInternal]);

  // Aynı anda yalnızca BİR ses görevi: yeni görev önceki tüm sesleri durdurur.
  const beginTask = useCallback(
    (taskId) => {
      stopInternal();
      taskRef.current = taskId;
      setCurrentTask(taskId);
    },
    [stopInternal]
  );

  // Görev yalnızca hâlâ o görevse kapatılır (eski kaynağın onended'i yeni görevi etkilemez).
  const endTask = useCallback((taskId) => {
    if (taskRef.current === taskId) {
      taskRef.current = null;
      setCurrentTask(null);
    }
  }, []);

  const isTask = useCallback((taskId) => taskRef.current === taskId, []);

  const throughFilter = useCallback(
    (node) => {
      const ctx = ensureContext();
      if (!ctx) return false;
      node.connect(filterRef.current);
      return true;
    },
    [ensureContext]
  );

  const loadAudio = useCallback(
    async (url) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return null;
        const arrayBuffer = await res.arrayBuffer();
        const ctx = ensureContext();
        if (!ctx) return null;
        return await ctx.decodeAudioData(arrayBuffer);
      } catch (err) {
        return null;
      }
    },
    [ensureContext]
  );

  const playBuffer = useCallback(
    (audioBuffer, { loop = false, task = null } = {}) => {
      const ctx = ensureContext();
      if (!ctx || !audioBuffer) return null;
      const src = ctx.createBufferSource();
      src.buffer = audioBuffer;
      src.loop = loop;
      src.connect(filterRef.current);
      if (!loop) {
        // Tek seferlik çalım bittiğinde görev otomatik kapatılır.
        src.onended = () => {
          sourcesRef.current.delete(src);
          if (task && taskRef.current === task) {
            taskRef.current = null;
            setCurrentTask(null);
          }
        };
      }
      sourcesRef.current.add(src);
      src.start();
      return src;
    },
    [ensureContext]
  );

  const playCue = useCallback(
    ({ freq = 220, duration = 0.3, when = 0 } = {}) => {
      const ctx = ensureContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + when);
      const env = ctx.createGain();
      const t = ctx.currentTime + when;
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(0.5, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(env);
      env.connect(filterRef.current);
      osc.start(t);
      osc.stop(t + duration + 0.05);
    },
    [ensureContext]
  );

  // Ses çıkış testi için kısa, güvenli ton (yanıp sönme değil).
  const playTestTone = useCallback(
    ({ freq = 440, duration = 1.2 } = {}) => {
      const ctx = ensureContext();
      if (!ctx) return false;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      const env = ctx.createGain();
      const t = ctx.currentTime;
      env.gain.setValueAtTime(0.0001, t);
      env.gain.exponentialRampToValueAtTime(0.4, t + 0.05);
      env.gain.setValueAtTime(0.4, t + duration - 0.1);
      env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(env);
      env.connect(filterRef.current);
      osc.start(t);
      osc.stop(t + duration + 0.05);
      // Test görevi bitince otomatik kapanır.
      window.setTimeout(() => {
        if (taskRef.current === 'test') {
          taskRef.current = null;
          setCurrentTask(null);
        }
      }, (duration + 0.2) * 1000);
      return true;
    },
    [ensureContext]
  );

  const getVoices = useCallback(() => {
    if (!('speechSynthesis' in window)) return [];
    return window.speechSynthesis.getVoices();
  }, []);

  const getVoicesForLang = useCallback((lang) => {
    const prefix = (lang || 'tr').toLowerCase();
    return getVoices().filter((v) => v.lang && v.lang.toLowerCase().indexOf(prefix) === 0);
  }, [getVoices]);

  const speak = useCallback(
    (text, lang, voiceMode) => {
      if (!('speechSynthesis' in window)) return null;
      const synth = window.speechSynthesis;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = BCP47[lang] || 'tr-TR';
      let voices = getVoicesForLang(lang);
      // İnsana benzer (doğal/nöral) sesleri tercih et
      const natural = voices.filter((v) => /natural|neural|premium|enhanced/i.test(v.name));
      if (natural.length) voices = natural;
      u.rate = 0.95; // daha doğal, robotik değil
      u.pitch = 1.0;
      if (voiceMode === 'B') {
        u.voice = voices[1] || voices[0] || null;
      } else {
        u.voice = voices[0] || null;
      }
      synth.speak(u);
      return u;
    },
    [getVoicesForLang]
  );

  // TATBİKAT TTS yedeği: verilen cümleleri sırayla okur, döngüler.
  const start = useCallback(
    (phases, lang, voiceMode, onPhase) => {
      ensureContext();
      beginTask('scenario');
      let index = 0;
      let loopNo = 1;
      const runPhase = () => {
        const text = phases[index];
        if (onPhase) onPhase(index, loopNo);
        playCue({ freq: 200 + index * 60, duration: 0.28 });
        const utterance = speak(text, lang, voiceMode);
        const advance = () => {
          index += 1;
          if (index >= phases.length) {
            index = 0;
            loopNo += 1;
          }
          timerRef.current = setTimeout(runPhase, 260);
        };
        if (utterance) {
          utterance.onend = advance;
          utterance.onerror = advance;
        } else {
          timerRef.current = setTimeout(advance, Math.max(1800, text.length * 95));
        }
      };
      runPhase();
    },
    [beginTask, ensureContext, playCue, speak]
  );

  // Yerel dosyayı (mp3/wav) döngüyle çalar; Stepper'ı zaman damgası tabanlı senkronlar.
  // stepTimes: her adımın aktif olacağı saniye (örn. [0, 3.5, 7, 10.5]).
  const startBuffer = useCallback(
    (audioBuffer, stepTimes, onPhase) => {
      const ctx = ensureContext();
      if (!ctx || !audioBuffer) return null;
      beginTask('scenario');
      const src = ctx.createBufferSource();
      src.buffer = audioBuffer;
      src.loop = true;
      src.connect(filterRef.current);
      src.start();
      const startedAt = ctx.currentTime;
      const duration = audioBuffer.duration || 1;
      const times = Array.isArray(stepTimes) && stepTimes.length ? stepTimes : [0];
      liveSourceRef.current = src;
      sourcesRef.current.add(src);
      const phaseForTime = (t) => {
        let phase = 0;
        for (let i = 0; i < times.length; i++) {
          if (t >= times[i]) phase = i;
        }
        return Math.min(phase, times.length - 1);
      };
      const tick = () => {
        if (!liveSourceRef.current) return;
        const elapsed = ctx.currentTime - startedAt;
        const loopNo = Math.floor(elapsed / duration) + 1;
        const within = elapsed % duration;
        const phase = phaseForTime(within);
        if (onPhase) onPhase(phase, loopNo);
        liveTimerRef.current = requestAnimationFrame(tick);
      };
      tick();
      return src;
    },
    [beginTask, ensureContext]
  );

  // Çıkış cihazı seçimi (Web Audio setSinkId).
  const setOutputDevice = useCallback(
    async (deviceId) => {
      const ctx = ensureContext();
      if (!ctx || typeof ctx.setSinkId !== 'function') return false;
      try {
        await ctx.setSinkId(deviceId);
        return true;
      } catch (err) {
        return false;
      }
    },
    [ensureContext]
  );

  const getOutputDevices = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return [];
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      return devices.filter((d) => d.kind === 'audiooutput');
    } catch (err) {
      return [];
    }
  }, []);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const load = () => getVoices();
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, [getVoices]);

  useEffect(() => () => stop(), [stop]);

  return {
    start,
    startBuffer,
    stop,
    beginTask,
    endTask,
    isTask,
    currentTask,
    loadAudio,
    playBuffer,
    playCue,
    playTestTone,
    throughFilter,
    getVoices,
    getVoicesForLang,
    speak,
    setOutputDevice,
    getOutputDevices,
  };
}
