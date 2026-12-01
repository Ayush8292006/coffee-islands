import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const CursorContext = createContext(null);

export function CursorProvider({ children }) {
  const [cursor, setCursor] = useState({ mode: 'default', label: '' });

  const setCursorMode = useCallback((mode = 'default', label = '') => {
    setCursor({ mode, label });
  }, []);

  const resetCursor = useCallback(() => {
    setCursor({ mode: 'default', label: '' });
  }, []);

  const value = useMemo(
    () => ({ cursor, setCursorMode, resetCursor }),
    [cursor, setCursorMode, resetCursor]
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    return {
      cursor: { mode: 'default', label: '' },
      setCursorMode: () => {},
      resetCursor: () => {},
    };
  }
  return ctx;
}
