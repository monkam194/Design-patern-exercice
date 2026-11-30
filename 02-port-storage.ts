/**
 * Exercice 2 : tester notre code
 */

// Le Port : l'API stable attendue par l'application
export interface StoragePort {
  set<T>(key: string, value: T): void;
  get<T>(key: string): T | null;
  remove(key: string): void;
}

// Code applicatif : il ne connaît que le port, jamais localStorage
type User = { name: string };

export function saveUser(storage: StoragePort, user: User): void {
  storage.set("user", user);
}

export function getUser(storage: StoragePort): User | null {
  return storage.get<User>("user");
}

// Une implémentation du port basée sur localStorage (le navigateur)
export const localStorageAdapter: StoragePort = {
  set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
  get: (key) => {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  },
  remove: (key) => localStorage.removeItem(key),
};

// --- En test : aucune API globale à mocker ------------------------------

const fakeStorage: StoragePort = (() => {
  const data = new Map<string, unknown>();
  return {
    set: (key, value) => void data.set(key, value),
    get: <T>(key: string) => (data.get(key) as T) ?? null,
    remove: (key) => void data.delete(key),
  };
})();

saveUser(fakeStorage, { name: "Jose" });
console.log(getUser(fakeStorage)); // { name: 'Jose' }
