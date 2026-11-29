import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { api } from '../api/client.js';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [status, setStatus] = useState({ online: false, demoMode: true, aiConfigured: false, model: '' });
  const [loading, setLoading] = useState(false);

  const notify = useCallback((message, type = 'info') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4200);
  }, []);

  const refreshStatus = useCallback(async () => {
    try {
      const [health, ai] = await Promise.all([api.health(), api.aiStatus()]);
      setStatus({
        online: health.status === 'ok',
        demoMode: health.demoMode,
        aiConfigured: health.aiConfigured || ai.configured,
        model: ai.model,
      });
    } catch {
      setStatus((prev) => ({ ...prev, online: false }));
    }
  }, []);

  useEffect(() => {
    refreshStatus();
    const timer = setInterval(refreshStatus, 20000);
    return () => clearInterval(timer);
  }, [refreshStatus]);

  const value = useMemo(
    () => ({ toasts, notify, status, refreshStatus, loading, setLoading }),
    [toasts, notify, status, refreshStatus, loading]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
