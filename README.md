# Pflege

CareConnect PoC – Pflegedokumentation, KI-Pflegeassistent & MDK-Lückenerkennung für ambulante Pflegedienste.

- **App:** [`poc-frontend/`](poc-frontend/) – React/Vite-Frontend, siehe [`poc-frontend/README.md`](poc-frontend/README.md) für Setup und Architektur.
- **Konzept & Bewertung:** [`docs/`](docs/) – Konzeptpapier, EU-AI-Act-Bewertung, Fachkonzepte.

## Entwicklung

```bash
npm --prefix poc-frontend install
npm run dev
```

## Deployment (GitHub Pages)

```bash
npm run deploy
```

Baut die App und veröffentlicht `poc-frontend/dist` auf dem `gh-pages`-Branch. Beim ersten Mal muss unter
**Settings → Pages** als Quelle der Branch `gh-pages` einmalig ausgewählt werden. Danach ist die App unter
`https://<github-user>.github.io/Pflege/` erreichbar.
