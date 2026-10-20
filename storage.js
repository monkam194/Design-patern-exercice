// Adapter autour de localStorage :
// - JSON.stringify / JSON.parse centralisés
// - plus de dépendance directe à localStorage (backend injectable)
// - gestion de null centralisée (valeur par défaut)
// - testable avec un faux stockage en mémoire

export function createStorage(backend = globalThis.localStorage) {
  return {
    get(key, defaultValue = null) {
      const raw = backend.getItem(key);
      if (raw === null) return defaultValue;
      try {
        return JSON.parse(raw);
      } catch {
        return defaultValue;
      }
    },
    set(key, value) {
      backend.setItem(key, JSON.stringify(value));
    },
    remove(key) {
      backend.removeItem(key);
    },
    has(key) {
      return backend.getItem(key) !== null;
    },
  };
}

// Faux stockage en mémoire, même interface que localStorage
export function createMemoryBackend() {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
}
