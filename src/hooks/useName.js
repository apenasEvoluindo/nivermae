import { useState, useCallback } from "react";

const KEY = "aniversario-mae:mom-name";

export function useName(defaultName = "Mãe") {
  const [name, setName] = useState(() => {
    try {
      return localStorage.getItem(KEY) || defaultName;
    } catch (e) {
      return defaultName;
    }
  });

  const save = useCallback((value) => {
    const clean = value.trim() || defaultName;
    setName(clean);
    try {
      localStorage.setItem(KEY, clean);
    } catch (e) {
      /* ignore */
    }
  }, [defaultName]);

  return [name, save];
}
