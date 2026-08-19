import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SCENARIOS, LANGS, SIRENS, getScenario, getApproval, icons } from '../data/scenarios';
import { useAudioLoop, PADDING_MS } from '../hooks/useAudioLoop';
import { isTtsConfigured, synthesizeSpeech } from '../services/ttsService';
import { useI18n } from '../i18n';
import { useApp } from '../AppContext';
import { exportLogs, probeFiles } from '../services/system';
import '../styles/emergency.css';

const pad = (n) => String(n).padStart(2, '0');
const clockStr = (d) => pad(d.getHours()) + ':' + pad(d.getMinutes());
const stampParts = (d) => ({
  date: pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear(),
  time: pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()),
});

function Clock() {
  const [time, setTime] = useState(() => clockStr(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(clockStr(new Date())), 10000);
    return () => clearInterval(id);
  }, []);
  return <div className="clock">{time}</div>;
}

function ModeSwitch({ mode, onChange, disabled, t }) {
  return (
    <div className="mode-switch" role="tablist" aria-label="Mode">
      <button type="button" className={`mode-btn mode-drill ${mode === 'drill' ? 'is-active' : ''}`} onClick={() => onChange('drill')} disabled={disabled} aria-pressed={mode === 'drill'}>
        🔵 {t('mode.drill')}
      </button>
      <button type="button" className={`mode-btn mode-live ${mode === 'live' ? 'is-active' : ''}`} onClick={() => onChange('live')} disabled={disabled} aria-pressed={mode === 'live'}>
        🔴 {t('mode.live')}
      </button>
    </div>
  );
}

function ScenarioPicker({ scenarios, selected, onSelect, lang, disabled, t }) {
  return (
    <section className="scenario-grid" aria-label={t('scenario.title')}>
      {scenarios.filter((s) => s.enabled).map((s) => (
        <button key={s.id} type="button" className={`scenario scenario-${s.id} ${selected === s.id ? 'selected' : ''}`} onClick={() => onSelect(s.id)} disabled={disabled} aria-pressed={selected === s.id}>
          {icons[s.iconKey]}
          <span className="scenario-label">{s.title[lang]}</span>
        </button>
      ))}
    </section>
  );
}

function VoiceSelector({ value, onChange, disabled, t }) {
  const options = [
    { id: 'A', label: t('voice.A') },
    { id: 'B', label: t('voice.B') },
  ];
  return (
    <section className={`voice-toggle ${disabled ? 'is-disabled' : ''}`}>
      <div className="voice-toggle-label">{t('voice.title')}</div>
      <div className="voice-toggle-options" role="group" aria-label={t('voice.title')}>
        {options.map((o) => (
          <button key={o.id} type="button" className={`voice-option ${value === o.id ? 'is-active' : ''}`} onClick={() => onChange(o.id)} aria-pressed={value === o.id} disabled={disabled}>
            <span className="voice-badge">{o.id}</span>
            <span className="voice-name">{o.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function ApprovedStatus({ approval, t }) {
  const map = {
    approved: { cls: 'ready', text: t('approved.ready') },
    pending: { cls: 'missing', text: t('approved.missing') },
  };
  const s = map[approval.status] || map.pending;
  return (
    <div className={`approved-status approved-${s.cls}`}>
      <span className="dot" />
      <span>{s.text}</span>
    </div>
  );
}

function Stepper({ scenario, current, variant, lang }) {
  return (
    <section className={`stepper stepper-${variant}`} aria-label="steps">
      {scenario.steps.map((step, i) => {
        const state = i === current ? 'active' : i < current ? 'done' : 'pending';
        return (
          <React.Fragment key={step.key}>
            {i > 0 && <div className="stepper-arrow" aria-hidden="true">›</div>}
            <div className={`step step-${state}`} aria-current={i === current ? 'step' : undefined}>
              <div className="step-num">{i + 1}</div>
              <div className="step-icon">{icons[step.icon]}</div>
              <div className="step-label">{step.title[lang]}</div>
              <div className="step-text">{step.text[lang]}</div>
            </div>
          </React.Fragment>
        );
      })}
    </section>
  );
}

function SlideToActivate({ active, disabled, onActivate, onDeactivate, t }) {
  const trackRef = useRef(null);
  const thumbRef = useRef(null);
  const grabRef = useRef(0);
  const draggingRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [metrics, setMetrics] = useState({ maxLeft: 0, thumbW: 0 });

  useLayoutEffectPolyfill(trackRef, thumbRef, setMetrics);
  useEffect(() => setProgress(active ? 1 : 0), [active]);

  const apply = (p) => {
    setProgress(p);
    if (!active && p >= 0.88) onActivate();
    else if (active && p < 0.22) onDeactivate();
  };
  const updateFromX = (clientX) => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;
    const rect = track.getBoundingClientRect();
    const thumbW = thumb.offsetWidth;
    const maxLeft = rect.width - thumbW;
    if (maxLeft <= 0) return;
    const center = clientX - rect.left + grabRef.current;
    const left = Math.max(0, Math.min(maxLeft, center - thumbW / 2));
    apply(left / maxLeft);
  };
  const onPointerDown = (e) => {
    if (disabled) return;
    draggingRef.current = true;
    setDragging(true);
    const track = trackRef.current;
    const thumb = thumbRef.current;
    const rect = track.getBoundingClientRect();
    grabRef.current = thumb.offsetLeft + thumb.offsetWidth / 2 - (e.clientX - rect.left);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
    updateFromX(e.clientX);
  };
  const onPointerMove = (e) => { if (draggingRef.current) updateFromX(e.clientX); };
  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    setProgress(active ? 1 : 0);
  };
  const onKeyDown = (e) => {
    if (disabled) return;
    const delta = e.key === 'ArrowRight' ? 0.1 : e.key === 'ArrowLeft' ? -0.1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = Math.max(0, Math.min(1, progress + delta));
    setProgress(next);
    if (next >= 0.88) onActivate();
  };

  const left = Math.round(progress * metrics.maxLeft);
  const fillW = left + metrics.thumbW / 2;

  return (
    <div className={`slider ${dragging ? 'dragging' : ''} ${disabled ? 'is-disabled' : ''}`}>
      <div
        className="slider-track"
        ref={trackRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={t('slider.hint')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        <div className="slider-fill" style={{ width: fillW + 'px' }} />
        <div className="slider-hint" style={{ opacity: progress > 0.5 ? 0 : 1 }}>
          <span>{disabled ? t('slider.noScenario') : t('slider.hint')}</span>
          {!disabled && <span className="chev" aria-hidden="true">››</span>}
        </div>
        <div className="slider-thumb" ref={thumbRef} style={{ left: left + 'px' }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 17 5-5-5-5" />
            <path d="m13 17 5-5-5-5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function useLayoutEffectPolyfill(trackRef, thumbRef, setMetrics) {
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const thumb = thumbRef.current;
      if (!track || !thumb) return;
      const thumbW = thumb.offsetWidth;
      setMetrics({ maxLeft: track.clientWidth - thumbW, thumbW });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, [trackRef, thumbRef, setMetrics]);
}

function HoldToActivate({ ready, onActivate, t }) {
  const [hold, setHold] = useState(0);
  const holdingRef = useRef(false);
  const rafRef = useRef(null);
  const startRef = useRef(0);
  const HOLD_MS = 3000;
  const tick = (ts) => {
    if (!holdingRef.current) return;
    const p = Math.min(1, (ts - startRef.current) / HOLD_MS);
    setHold(p);
    if (p >= 1) { holdingRef.current = false; setHold(0); onActivate(); return; }
    rafRef.current = requestAnimationFrame(tick);
  };
  const onDown = (e) => {
    if (!ready) return;
    holdingRef.current = true;
    startRef.current = performance.now();
    e.preventDefault();
    rafRef.current = requestAnimationFrame(tick);
  };
  const onUp = () => { holdingRef.current = false; setHold(0); if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);
  return (
    <button type="button" className={`hold-button ${ready ? 'is-ready' : 'is-disabled'}`} onPointerDown={onDown} onPointerUp={onUp} onPointerLeave={onUp} onPointerCancel={onUp} onContextMenu={(e) => e.preventDefault()} disabled={!ready} aria-label={t('hold.label')}>
      <span className="hold-progress" style={{ width: (hold * 100) + '%' }} />
      <span className="hold-label">{ready ? t('hold.label') : t('hold.disabled')}</span>
      {ready && <span className="hold-hint">{t('hold.hint')}</span>}
    </button>
  );
}

function AnnouncementComposer({ playing, ttsConfigured, onPlay, onStop, t }) {
  const [text, setText] = useState('');
  const [loop, setLoop] = useState(false);
  const [source, setSource] = useState('standard'); // 'standard' | 'cloned'
  return (
    <section className="announce-card">
      <div className="announce-head">
        <span className="announce-title">🎙 {t('custom.title')}</span>
        <label className="announce-loop">
          <input type="checkbox" checked={loop} onChange={(e) => setLoop(e.target.checked)} /> {t('custom.loop')}
        </label>
      </div>
      <textarea className="announce-input" value={text} onChange={(e) => setText(e.target.value)} placeholder={t('custom.placeholder')} rows={2} aria-label={t('custom.placeholder')} />
      <div className="tts-toggle" role="group" aria-label={t('tts.source')}>
        <span className="tts-toggle-label">{t('tts.source')}</span>
        <button type="button" className={`tts-option tts-standard ${source === 'standard' ? 'is-active' : ''}`} onClick={() => setSource('standard')} aria-pressed={source === 'standard'}>
          <span className="tts-badge">🧑‍💻</span> {t('tts.standard')}
        </button>
        <button type="button" className={`tts-option tts-cloned ${source === 'cloned' ? 'is-active' : ''}`} onClick={() => setSource('cloned')} aria-pressed={source === 'cloned'}>
          <span className="tts-badge">🎤</span> {t('tts.cloned')}
        </button>
      </div>
      <div className="announce-actions">
        {!ttsConfigured && <span className="tts-hint">{t('tts.notConfigured')}</span>}
        <button type="button" className={`announce-play ${playing ? 'is-playing' : ''}`} onClick={() => (playing ? onStop() : onPlay(text, loop, source))}>
          {playing ? t('custom.stop') : '▶ ' + t('custom.play')}
        </button>
      </div>
    </section>
  );
}

function ReadinessPanel({ lang, audio, t }) {
  const [results, setResults] = useState(null);
  const [running, setRunning] = useState(false);
  const run = async () => {
    setRunning(true);
    const audioCtxOk = Boolean(window.AudioContext || window.webkitAudioContext);
    const voicesOk = audio.getVoicesForLang(lang).length > 0;

    const audioUrls = [];
    SCENARIOS.forEach((s) => {
      const m = s.audio?.[lang] || {};
      ['standard', 'cloned', 'approved'].forEach((k) => {
        if (m[k]) audioUrls.push(m[k]);
      });
    });
    const sirenUrls = Object.values(SIRENS).map((s) => s.file);
    const probes = await probeFiles([...audioUrls, ...sirenUrls]);
    const audioProbes = probes.slice(0, audioUrls.length);
    const sirenProbes = probes.slice(audioUrls.length);
    const audioReady = audioProbes.filter((p) => p.ok).length;
    const sirensOk = sirenProbes.every((p) => p.ok);
    setResults({ audioCtxOk, voicesOk, sirensOk, audioReady, audioTotal: audioUrls.length });
    setRunning(false);
  };
  const items = results
    ? [
        { label: t('readiness.audioContext'), ok: results.audioCtxOk },
        { label: t('readiness.voices').replace('{lang}', lang.toUpperCase()), ok: results.voicesOk },
        { label: t('readiness.sirens'), ok: results.sirensOk },
        { label: t('readiness.audioMap').replace('{ready}', results.audioReady).replace('{total}', results.audioTotal), ok: results.audioReady > 0 },
        { label: t('readiness.offline'), ok: true },
      ]
    : [];
  return (
    <section className="panel-box">
      <div className="panel-box-head">{t('readiness.title')}</div>
      <button type="button" className="panel-action" onClick={run} disabled={running}>{t('readiness.run')}</button>
      {results && (
        <ul className="check-list">
          {items.map((it) => (
            <li key={it.label} className={it.ok ? 'ok' : 'bad'}>
              {it.ok ? '✓' : '✗'} {it.label}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function AudioTestPanel({ audio, t }) {
  const [answered, setAnswered] = useState(null);
  const play = () => {
    audio.beginTask('test');
    audio.playTestTone({ freq: 440, duration: 1.2 });
    setAnswered(null);
  };
  return (
    <section className="panel-box">
      <div className="panel-box-head">{t('audioTest.title')}</div>
      <button type="button" className="panel-action" onClick={play}>{t('audioTest.play')}</button>
      <div className="audio-test-q">{t('audioTest.question')}</div>
      <div className="audio-test-btns">
        <button type="button" className="btn-yes" onClick={() => setAnswered(true)}>{t('audioTest.yes')}</button>
        <button type="button" className="btn-no" onClick={() => setAnswered(false)}>{t('audioTest.no')}</button>
      </div>
      {answered != null && <div className={answered ? 'ok' : 'bad'}>{answered ? '✓' : '✗'}</div>}
    </section>
  );
}

function ApprovalPanel({ lang, approvals, setApproval, onPreview, t }) {
  return (
    <section className="panel-box">
      <div className="panel-box-head">{t('approval.title')}</div>
      <div className="approval-hint">{t('approval.hint')}</div>
      <div className="approval-list">
        {SCENARIOS.map((s) => {
          const a = approvals[s.id]?.[lang] || { status: 'pending', file: null };
          return (
            <div key={s.id} className="approval-row">
              <span className="approval-name">{s.title[lang]}</span>
              <span className={`approval-status ${a.status}`}>{a.status === 'approved' ? t('approval.approved') : t('approval.pending')}</span>
              <button type="button" className="btn-preview" onClick={() => onPreview(s.id)} aria-label={t('audioTest.play')}>▶</button>
              <button type="button" className={a.status === 'approved' ? 'btn-reject' : 'btn-approve'} onClick={() => setApproval(s.id, lang, a.status === 'approved' ? 'pending' : 'approved', s.audio[lang]?.approved || s.audio[lang]?.standard)}>{a.status === 'approved' ? t('approval.reject') : t('approval.approve')}</button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SirenSection({ lang, onPlay, playingId, t }) {
  return (
    <section className="panel-box">
      <div className="panel-box-head">🚨 {t('siren.title')}</div>
      <div className="siren-hint">{t('siren.hint')}</div>
      <div className="siren-grid">
        {Object.values(SIRENS).map((s) => (
          <div key={s.id} className="siren-item">
            <button type="button" className={`siren-btn siren-${s.id} ${playingId === s.id ? 'is-playing' : ''}`} onClick={() => onPlay(s)}>
              {s.label[lang]}
            </button>
            <div className="siren-desc">{s.desc[lang]}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RepeatSelector({ value, onChange, t }) {
  const options = ['infinite', '1', '2', '3'];
  return (
    <div className="repeat-selector" role="group" aria-label={t('repeat.title')}>
      <span className="repeat-label">{t('repeat.title')}:</span>
      {options.map((o) => (
        <button key={o} type="button" className={`repeat-btn ${value === o ? 'is-active' : ''}`} onClick={() => onChange(o)} aria-pressed={value === o}>
          {o === 'infinite' ? '∞' : o + '×'}
        </button>
      ))}
    </div>
  );
}

function SettingsModal({ t, lang, setLang, theme, setTheme, operator, setOperator, offline, audio, logs, clearLogs, approvals, setApproval, onPreview, onClose, task, sirenId, onPlaySiren, onStopTask }) {
  return (
    <div className="settings-modal" role="dialog" aria-modal="true" aria-label={t('settings.title')}>
      <div className="settings-modal-head">
        <span className="settings-modal-title">⚙️ {t('settings.title')}</span>
        <button type="button" className="panel-close" onClick={onClose} aria-label="close">✕</button>
      </div>
      <div className="settings-modal-body">
        <section className="settings-group">
          <div className="settings-group-title">{t('language.label')}</div>
          <div className="lang-picker" role="group" aria-label={t('language.label')}>
            {LANGS.map((l) => (
              <button key={l} type="button" className={`lang-btn ${lang === l ? 'is-active' : ''}`} onClick={() => setLang(l)} aria-pressed={lang === l}>{l.toUpperCase()}</button>
            ))}
          </div>
        </section>

        <section className="settings-group">
          <div className="settings-group-title">{t('theme.title')}</div>
          <button type="button" className="settings-row-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? icons.sun : icons.moon} {theme === 'dark' ? t('theme.light') : t('theme.dark')}
          </button>
        </section>

        <section className="settings-group">
          <div className="settings-group-title">{t('operator.label')}</div>
          <input className="settings-input" type="text" value={operator} onChange={(e) => setOperator(e.target.value)} placeholder="—" maxLength={40} aria-label={t('operator.label')} />
        </section>

        <section className="settings-group">
          <div className="settings-group-title">{t('readiness.offline')}</div>
          <div className={`offline-pill ${offline ? 'is-offline' : 'is-online'}`}>
            <span className="dot" />
            {offline ? 'OFFLINE' : 'ONLINE'}
          </div>
        </section>

        <SirenSection lang={lang} onPlay={onPlaySiren} playingId={task === 'siren' ? sirenId : null} t={t} />
        <ReadinessPanel lang={lang} audio={audio} t={t} />
        <AudioTestPanel audio={audio} t={t} />
        <ApprovalPanel lang={lang} approvals={approvals} setApproval={setApproval} onPreview={onPreview} t={t} />

        <section className="panel-box">
          <div className="panel-box-head">{t('log.title')} ({logs.length})</div>
          <div className="log-actions">
            <button type="button" onClick={() => exportLogs(logs, 'json')}>JSON</button>
            <button type="button" onClick={() => exportLogs(logs, 'csv')}>CSV</button>
            <button type="button" onClick={clearLogs}>{t('log.cleared')}</button>
          </div>
          <div className="log-list-inline">
            {logs.length === 0 ? (
              <div className="log-empty">{t('log.empty')}</div>
            ) : (
              logs.slice(0, 60).map((e, i) => (
                <div key={i} className="log-entry">
                  <div className="log-line">
                    <span className="log-date">{e.date} {e.start}</span>
                    <span className={`log-mode log-mode-${e.mode}`}>{e.mode}</span>
                    {e.end && <span className="log-end">→ {e.end}</span>}
                  </div>
                  <div className="log-line log-line-sub">
                    <span>{e.scenario}</span><span>·</span><span>{e.voice}</span>
                    {e.operator && <><span>·</span><span>{t('log.operator')}: {e.operator}</span></>}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function EmergencyPanel() {
  const { t, lang, setLang } = useI18n();
  const app = useApp();
  const { mode, setMode, scenarioId, setScenarioId, voiceMode, setVoiceMode, active, setActive, phase, setPhase, loop, setLoop, theme, setTheme, logs, addLog, closeLastLog, clearLogs, approvals, setApproval, operator, setOperator, offline } = app;
  const audio = useAudioLoop();

  const [repeatCount, setRepeatCount] = useState('infinite');
  const [showSettings, setShowSettings] = useState(false);
  const [sirenId, setSirenId] = useState(null);

  const scenario = getScenario(scenarioId);
  const variant = mode === 'live' ? 'live' : 'test';
  const approval = getApproval(scenarioId, lang);

  const sirenTimerRef = useRef(null);
  const announcementTimerRef = useRef(null);
  const task = audio.currentTask;

  const stopAll = useCallback(() => {
    if (sirenTimerRef.current) clearTimeout(sirenTimerRef.current);
    sirenTimerRef.current = null;
    if (announcementTimerRef.current) clearTimeout(announcementTimerRef.current);
    announcementTimerRef.current = null;
    audio.stop();
  }, [audio]);

  // Siren: diğer tüm ses görevlerini durdurur; bitince görev otomatik kapanır.
  const playSiren = (siren) => {
    setSirenId(siren.id);
    audio.beginTask('siren');
    audio.loadAudio(siren.file).then((buf) => {
      if (buf && audio.isTask('siren')) audio.playBuffer(buf, { loop: false, task: 'siren' });
    });
  };

  // Anlık duyuru: metni sese çevirir; ses TAMAMEN bitince (onended) 1.5 sn bekler,
  // tekrar istenirse aynı anons yeniden okunur. API anahtarı tanımlıysa ElevenLabs
  // kullanılır, değilse tarayıcının yerleşik TTS'ine düşülür (kesilme yok, tahmin yok).
  const startAnnouncement = (text, shouldLoop, source) => {
    if (!text.trim()) return;
    audio.beginTask('announcement');
    const onEnded = () => {
      if (!audio.isTask('announcement')) return;
      if (shouldLoop) {
        announcementTimerRef.current = setTimeout(() => playOnce(), PADDING_MS);
      } else {
        audio.endTask('announcement');
      }
    };
    const playOnce = async () => {
      if (!audio.isTask('announcement')) return;
      if (isTtsConfigured()) {
        try {
          const buf = await synthesizeSpeech({ text, source });
          if (audio.isTask('announcement') && (await audio.playTtsBuffer(buf, { onEnded }))) return;
        } catch (err) {
          /* API hatası → tarayıcı sesine düş */
        }
      }
      const fallbackVoice = source === 'cloned' ? 'B' : 'A';
      const u = audio.speak(text, lang, fallbackVoice);
      if (u) {
        u.onend = onEnded;
        u.onerror = onEnded;
      } else {
        onEnded();
      }
    };
    playOnce();
  };

  const handleSelectScenario = (id) => {
    if (active) handleStop();
    setScenarioId(id);
    setPhase(-1);
    setLoop(0);
  };

  const handleChangeMode = (m) => {
    if (m === mode) return;
    if (active) handleStop();
    setMode(m);
    setPhase(-1);
    setLoop(0);
  };

  const handleStart = () => {
    if (!scenario || active) return;
    const now = new Date();
    const voice = mode === 'live' ? t('approval.approved') : voiceMode === 'A' ? 'A · ' + t('voice.A') : 'B · ' + t('voice.B');
    addLog({ ...stampParts(now), mode: mode === 'live' ? 'LIVE' : 'TATBİKAT', scenario: scenario.title[lang], voice, operator: operator.trim(), start: stampParts(now).time, end: null });
    setActive(true);
  };

  const handleStop = () => {
    closeLastLog(stampParts(new Date()).time);
    stopAll();
    setActive(false);
    setPhase(-1);
    setLoop(0);
  };

  // Siren/duyuru/test gibi ikincil görevleri durdurur (senaryo logunu etkilemez).
  const handleStopTask = () => {
    stopAll();
    setSirenId(null);
  };

  // ses aktivasyonu — Stepper zaman damgalarıyla senkronize ilerler
  useEffect(() => {
    if (active && scenario) {
      setPhase(0);
      setLoop(1);
      const onPhase = (idx, loopNo) => {
        setPhase(idx);
        setLoop(loopNo);
        if (repeatCount !== 'infinite' && loopNo > parseInt(repeatCount, 10)) {
          setActive(false);
        }
      };
      if (mode === 'live') {
        const appr = getApproval(scenario.id, lang);
        if (appr.status === 'approved' && appr.file) {
          audio.loadAudio(appr.file).then((buf) => { if (buf) audio.startBuffer(buf, scenario.stepTimes, onPhase); });
        } else {
          setActive(false);
        }
      } else {
        const langAudio = scenario.audio[lang] || {};
        const url = voiceMode === 'A' ? langAudio.standard : langAudio.cloned;
        if (url) {
          audio.loadAudio(url).then((buf) => {
            if (buf) audio.startBuffer(buf, scenario.stepTimes, onPhase);
            else audio.start(scenario.steps.map((s) => s.text[lang]), lang, voiceMode, onPhase);
          });
        } else {
          audio.start(scenario.steps.map((s) => s.text[lang]), lang, voiceMode, onPhase);
        }
      }
    } else {
      audio.stop();
      setPhase(-1);
      setLoop(0);
    }
    return () => audio.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // klavye kısayolları
  useEffect(() => {
    const onKey = (e) => {
      if (e.target && (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')) return;
      if (e.key === 'Escape') { if (active) handleStop(); else handleStopTask(); return; }
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= SCENARIOS.length) handleSelectScenario(SCENARIOS[n - 1].id);
      else if (e.key === 'a' || e.key === 'A') setVoiceMode('A');
      else if (e.key === 'b' || e.key === 'B') setVoiceMode('B');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, mode, scenario, lang]);

  const statusText = active ? (mode === 'live' ? t('status.live') : t('status.drill')) : t('status.idle');
  const taskLabel =
    task === 'siren'
      ? t('task.siren')
      : task === 'announcement'
        ? t('task.announcement')
        : task === 'test'
          ? t('task.test')
          : task === 'preview'
            ? t('task.preview')
            : null;
  const loopState = active
    ? (mode === 'live' ? t('loop.live') : t('loop.drill')) + ' · ' + t('loop.cycle') + ' ' + loop
    : task
      ? taskLabel
      : scenario
        ? t('loop.ready') + ' · ' + scenario.title[lang]
        : t('loop.ready');

  const previewApproval = (id) => {
    const s = getScenario(id);
    const lngAudio = s.audio[lang] || {};
    const url = lngAudio.standard || lngAudio.cloned;
    if (url) {
      audio.beginTask('preview');
      audio.loadAudio(url).then((buf) => {
        if (buf && audio.isTask('preview')) audio.playBuffer(buf, { loop: false, task: 'preview' });
      });
    } else {
      audio.beginTask('preview');
      const u = audio.speak(s.title[lang] + '. ' + s.steps[0].text[lang], lang, 'A');
      if (u) {
        u.onend = () => audio.endTask('preview');
        u.onerror = () => audio.endTask('preview');
      }
    }
  };

  return (
    <div className={`panel variant-${variant} ${active ? 'active' : ''} ${task ? 'has-task' : ''}`}>
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">{icons.megaphone}</div>
          <div>
            <div className="brand-name">{t('brand.name')}</div>
            <div className="brand-sub">{t('brand.sub')}</div>
          </div>
        </div>
        <div className="status">
          <span className="dot" />
          <span className="status-text">{active ? statusText : taskLabel || statusText}</span>
        </div>
        <div className="header-right">
          <Clock />
          <button type="button" className="icon-btn" onClick={() => setShowSettings((v) => !v)} aria-label={t('settings.title')} aria-haspopup="dialog">
            {icons.settings}
          </button>
        </div>
      </header>

      <main className="content">
        {active ? (
          <Stepper scenario={scenario} current={phase} variant={variant} lang={lang} />
        ) : (
          <>
            <ModeSwitch mode={mode} onChange={handleChangeMode} disabled={false} t={t} />
            <ScenarioPicker scenarios={SCENARIOS} selected={scenarioId} onSelect={handleSelectScenario} lang={lang} disabled={false} t={t} />

            {mode === 'drill' && scenarioId && (
              <>
                <VoiceSelector value={voiceMode} onChange={setVoiceMode} disabled={false} t={t} />
                <RepeatSelector value={repeatCount} onChange={setRepeatCount} t={t} />
              </>
            )}
            {mode === 'live' && scenarioId && (
              <>
                <ApprovedStatus approval={approval} t={t} />
                <div className="disclaimer">{t('disclaimer')}</div>
              </>
            )}

            <AnnouncementComposer
              playing={task === 'announcement'}
              ttsConfigured={isTtsConfigured()}
              onPlay={startAnnouncement}
              onStop={handleStopTask}
              t={t}
            />
          </>
        )}

        <section className="loop">
          <div className="loop-head">
            <span>{t('loop.title')}</span>
            <span>{loopState}</span>
          </div>
          <div className="loop-track">
            <div className={`loop-fill ${active ? 'is-running' : ''}`} />
          </div>
        </section>
      </main>

      <footer className="action-zone">
        {active ? (
          <button type="button" className={`stop-button stop-${variant}`} onClick={handleStop}>⏹ {t('stop.label')}</button>
        ) : mode === 'drill' ? (
          <SlideToActivate active={active} disabled={!scenarioId} onActivate={handleStart} onDeactivate={handleStop} t={t} />
        ) : (
          <HoldToActivate ready={approval.status === 'approved' && Boolean(approval.file)} onActivate={handleStart} t={t} />
        )}
      </footer>

      {/* İkincil görev (siren, anons, test, önizleme) çalarken her yerden erişilebilir DURDUR */}
      {task && !active && (
        <button type="button" className="floating-stop" onClick={handleStopTask} aria-label={t('task.stop')}>
          <span className="floating-stop-icon">⏹</span>
          <span>{t('task.stop')}</span>
        </button>
      )}

      {showSettings && (
        <SettingsModal
          t={t}
          lang={lang}
          setLang={setLang}
          theme={theme}
          setTheme={setTheme}
          operator={operator}
          setOperator={setOperator}
          offline={offline}
          audio={audio}
          logs={logs}
          clearLogs={clearLogs}
          approvals={approvals}
          setApproval={setApproval}
          onPreview={previewApproval}
          onClose={() => setShowSettings(false)}
          task={task}
          sirenId={sirenId}
          onPlaySiren={playSiren}
          onStopTask={handleStopTask}
        />
      )}

      <div className="sr-only" role="status" aria-live="polite">{statusText}</div>
    </div>
  );
}
