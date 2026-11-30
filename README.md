# Design Patterns — exercices

Un fichier TypeScript par exercice, à la racine.

| Fichier | Exercice | Pattern |
|---|---|---|
| `01-adapter-local-storage.ts` | Adapter `localStorage` | Adapter |
| `02-port-storage.ts` | Tester notre code | Port |
| `03-strategy-choisir-stockage.ts` | Choisir le stockage | Strategy |
| `04-factory-user-repository.ts` | Créer le bon repository | Factory |
| `05-builder-requete-http.ts` | Construire une requête | Builder |
| `06-ddd-inscription/` | Organiser l'inscription | DDD · Ports & Adapters |

## 06 — Organiser l'inscription

```
06-ddd-inscription/
├── domain/                          règles métier, aucune technique
│   ├── user.ts                      entité User
│   ├── user-repository.port.ts      port : sauvegarder l'utilisateur
│   ├── email-sender.port.ts         port : envoyer l'email
│   └── register-user.ts             use case registerUser
├── infrastructure/                  le "comment" technique
│   ├── in-memory-user-repository.ts adapter : fausse base en mémoire
│   └── console-email-sender.ts      adapter : faux envoi d'email
└── main.ts                          injection des dépendances
```

Enchaînement : API technique existante → **Adapter** → **Port** stable → **Strategies** interchangeables.

Puis **Factory** : choisir à un seul endroit quelle implémentation créer selon l'environnement.

Puis **Builder** : construire une requête HTTP étape par étape (`withHeader`, `withQuery`, `withJsonBody`…) et valider sa cohérence dans `build()`, au lieu de passer un gros objet de configuration.

## Lancer

```bash
npm install
npm run adapter     # ou: port, strategy, factory, builder, ddd
npm run typecheck
```
