/**
 * Exercice 1 : adapter localStorage
*/

// L'API technique existante : la forme de localStorage (on n'en garde que ce qui sert)
interface WebStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

// L'Adapter : expose une API simple et typée
export function createLocalStorageAdapter(backend: WebStorageLike = globalThis.localStorage) {
  return {
    set<T>(key: string, value: T): void {
      backend.setItem(key, JSON.stringify(value));
    },
    get<T>(key: string): T | null {
      const raw = backend.getItem(key);
      if (raw === null) return null;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return null; // donnée corrompue : null au même endroit que "absente"
      }
    },
    remove(key: string): void {
      backend.removeItem(key);
    },
  };
}

// --- Utilisation ---------------------------------------------------------

type User = { name: string };

// Faux localStorage en mémoire, pour pouvoir lancer le fichier avec Node
function createFakeWebStorage(): WebStorageLike {
  const data = new Map<string, string>();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => void data.set(key, value),
    removeItem: (key) => void data.delete(key),
  };
}

const storage = createLocalStorageAdapter(createFakeWebStorage());

storage.set<User>("user", { name: "Jose" });
console.log(storage.get<User>("user")); // { name: 'Jose' }
storage.remove("user");
console.log(storage.get<User>("user")); // null
