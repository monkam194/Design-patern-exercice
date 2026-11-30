/**
 * Exercice 3 : choisir le stockage
*/

export interface StoragePort {
  set<T>(key: string, value: T): void;
  get<T>(key: string): T | null;
  remove(key: string): void;
}

// --- Les stratégies interchangeables ------------------------------------

export const localStorageStrategy: StoragePort = {
  set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
  get: (key) => {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  },
  remove: (key) => localStorage.removeItem(key),
};

export const sessionStorageStrategy: StoragePort = {
  set: (key, value) => sessionStorage.setItem(key, JSON.stringify(value)),
  get: (key) => {
    const value = sessionStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  },
  remove: (key) => sessionStorage.removeItem(key),
};

// Faux stockage pour les tests (et pour lancer ce fichier avec Node)
export function createMemoryStrategy(): StoragePort {
  const data = new Map<string, unknown>();
  return {
    set: (key, value) => void data.set(key, structuredClone(value)),
    get: <T>(key: string) => (data.has(key) ? structuredClone(data.get(key) as T) : null),
    remove: (key) => void data.delete(key),
  };
}

// --- Utilisation ---------------------------------------------------------

type User = { name: string };

export function saveUser(storage: StoragePort, user: User): void {
  storage.set("user", user);
}

// Dans le navigateur :
//   saveUser(localStorageStrategy, user);
//   saveUser(sessionStorageStrategy, user);

const memory = createMemoryStrategy();
saveUser(memory, { name: "Jose" });
console.log(memory.get<User>("user")); // { name: 'Jose' }
