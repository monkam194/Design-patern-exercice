/**
 * Exercice 5 : construire une requête
 * Pattern : BUILDER
 *
 * Une requête HTTP peut contenir : une méthode, une URL, des headers, un body
 * et des paramètres optionnels. Passer un gros objet de configuration partout
 * devient vite verbeux et peu lisible.
 *
 * Objectif : construire la requête progressivement, étape par étape,
 * puis obtenir un objet final cohérent avec build().
 */

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

// Le produit final : une requête immuable, prête à être envoyée
export type HttpRequest = Readonly<{
  method: HttpMethod;
  url: string;
  headers: Readonly<Record<string, string>>;
  body?: string;
  timeoutMs?: number;
}>;

// --- Le Builder ---------------------------------------------------------

export class RequestBuilder {
  private method: HttpMethod = "GET";
  private readonly headers: Record<string, string> = {};
  private readonly query = new URLSearchParams();
  private body?: string;
  private timeoutMs?: number;

  constructor(private readonly baseUrl: string) {}

  static get(url: string): RequestBuilder {
    return new RequestBuilder(url).withMethod("GET");
  }

  static post(url: string): RequestBuilder {
    return new RequestBuilder(url).withMethod("POST");
  }

  withMethod(method: HttpMethod): this {
    this.method = method;
    return this;
  }

  withHeader(name: string, value: string): this {
    this.headers[name] = value;
    return this;
  }

  withBearerToken(token: string): this {
    return this.withHeader("Authorization", `Bearer ${token}`);
  }

  withQuery(name: string, value: string | number | boolean): this {
    this.query.append(name, String(value));
    return this;
  }

  withJsonBody(data: unknown): this {
    this.body = JSON.stringify(data);
    return this.withHeader("Content-Type", "application/json");
  }

  withTimeout(ms: number): this {
    this.timeoutMs = ms;
    return this;
  }

  // Vérifie la cohérence une seule fois, au moment de construire
  build(): HttpRequest {
    if (!this.baseUrl) {
      throw new Error("Une requête doit avoir une URL");
    }
    if (this.body !== undefined && (this.method === "GET" || this.method === "DELETE")) {
      throw new Error(`Une requête ${this.method} ne doit pas avoir de body`);
    }

    const queryString = this.query.toString();
    const url = queryString ? `${this.baseUrl}?${queryString}` : this.baseUrl;

    return Object.freeze({
      method: this.method,
      url,
      headers: Object.freeze({ ...this.headers }),
      ...(this.body !== undefined && { body: this.body }),
      ...(this.timeoutMs !== undefined && { timeoutMs: this.timeoutMs }),
    });
  }
}

// --- Utilisation ---------------------------------------------------------

// Avant : un gros objet de configuration à remplir d'un coup
// send({ method: "POST", url: "...", headers: { ... }, body: JSON.stringify(...), timeout: 5000 })

// Après : on construit progressivement, seulement ce dont on a besoin
const searchUsers = RequestBuilder.get("https://api.example.com/users")
  .withQuery("search", "jose")
  .withQuery("limit", 10)
  .withHeader("Accept", "application/json")
  .build();

const createUser = RequestBuilder.post("https://api.example.com/users")
  .withBearerToken("mon-token")
  .withJsonBody({ name: "Jose" })
  .withTimeout(5000)
  .build();

console.log(searchUsers);
console.log(createUser);

// La requête construite peut ensuite être envoyée avec fetch :
//   fetch(createUser.url, {
//     method: createUser.method,
//     headers: createUser.headers,
//     body: createUser.body,
//     signal: createUser.timeoutMs ? AbortSignal.timeout(createUser.timeoutMs) : undefined,
//   });

try {
  RequestBuilder.get("https://api.example.com/users").withJsonBody({ name: "Jose" }).build();
} catch (error) {
  console.log("Refusé :", (error as Error).message);
}
