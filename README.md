# PortSecNgoumou.cm

Le portail officiel du Port Sec de Ngoumou. Une plateforme multimodale de nouvelle generation concue pour accelerer les echanges, renforcer la competitivite du Cameroun et connecter durablement les corridors regionaux.

## Stack

- Next.js App Router
- Prisma
- Auth custom secure sessions
- Simulateur portuaire IA avec fallback local et option Gemini via `GEMINI_API_KEY`
- Module `Viize Trafic` pour la lecture live corridor, le comptage et la classification

## Run

```bash
npm install
npm run db:generate
npm run build
```
