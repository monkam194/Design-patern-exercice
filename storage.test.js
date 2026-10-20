// Lancer avec : node storage.test.js
import assert from "node:assert";
import { createStorage, createMemoryBackend } from "./storage.js";

const storage = createStorage(createMemoryBackend());

storage.set("user", { name: "Jose", age: 25 });
assert.deepStrictEqual(storage.get("user"), { name: "Jose", age: 25 });

assert.strictEqual(storage.get("absent"), null);
assert.deepStrictEqual(storage.get("absent", []), []);

storage.remove("user");
assert.strictEqual(storage.has("user"), false);

const broken = createMemoryBackend();
broken.setItem("bad", "{pas du json");
assert.strictEqual(createStorage(broken).get("bad", "défaut"), "défaut");

console.log("Tous les tests passent ✅");
