import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { APPROVALS } from './data/scenarios';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [mode, setMode] = useState('drill'); // 'drill' | 'live'
  const [scenarioId, setScenarioId] = useState(null);
  const [voiceMode, setVoiceMode] = useState('A'); // 'A' | 'B'
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState(-1);
  const [loop, setLoop] = useState(0);
  const [operator, setOperator] = useState(() => {
    try {
      return localStorage.getItem('evac-operator') || '';
    } catch (e) {
      return '';
    }
  });

  const [offline, setOffline] = useState(() => (typeof navigator !== 'undefined' ? !navigator.onLine : false));

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('evac-theme') || 'light';
    } catch (e) {
      return 'light';
    }
  });

  const [logs, setLogs] = useState([]);
  const [approvals, setApprovals] = useState(APPROVALS);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('evac-theme', theme);
    } catch (e) {
      /* noop */
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('evac-operator', operator);
    } catch (e) {
      /* noop */
    }
  }, [operator]);

  useEffect(() => {
    const goOnline = () => setOffline(false);
    const goOffline = () => setOffline(true);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('evac-event-log');
      if (saved) setLogs(JSON.parse(saved));
    } catch (e) {
      /* noop */
    }
  }, []);

  const persistLogs = useCallback((next) => {
    try {
      localStorage.setItem('evac-event-log', JSON.stringify(next));
    } catch (e) {
      /* noop */
    }
    return next;
  }, []);

  const addLog = useCallback(
    (entry) => {
      setLogs((prev) => persistLogs([entry, ...prev].slice(0, 500)));
    },
    [persistLogs]
  );

  const closeLastLog = useCallback(
    (end) => {
      setLogs((prev) => persistLogs(prev.map((e, i) => (i === 0 ? { ...e, end } : e))));
    },
    [persistLogs]
  );

  const clearLogs = useCallback(() => {
    setLogs(persistLogs([]));
  }, [persistLogs]);

  const setApproval = useCallback((scenario, lang, status, file) => {
    setApprovals((prev) => ({
      ...prev,
      [scenario]: { ...(prev[scenario] || {}), [lang]: { status, file: file || null } },
    }));
  }, []);

  const value = useMemo(
    () => ({
      mode,
      setMode,
      scenarioId,
      setScenarioId,
      voiceMode,
      setVoiceMode,
      active,
      setActive,
      phase,
      setPhase,
      loop,
      setLoop,
      operator,
      setOperator,
      offline,
      theme,
      setTheme,
      logs,
      addLog,
      closeLastLog,
      clearLogs,
      approvals,
      setApproval,
    }),
    [mode, scenarioId, voiceMode, active, phase, loop, operator, offline, theme, logs, approvals, addLog, closeLastLog, clearLogs, setApproval]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
