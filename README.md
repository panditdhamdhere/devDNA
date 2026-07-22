# DevDNA

Analyze any public GitHub profile and generate a fun, shareable **Developer DNA** report — Spotify Wrapped energy meets Steam achievements for engineers.

## Features

- GitHub GraphQL fetch (profile, repos, languages, commits, contributions, topics)
- Developer type, language donut, coding schedule heatmap
- Commit quality, consistency, testing, documentation, AI usage, chaos scores
- Achievements, power level gauge, fun stats, coffee estimate
- AI-style summary, coding horoscope, alignment chart, repo personalities
- Share card PNG export with QR code
- Compare two developers (“Who would survive production?”)
- GitHub Wrapped year-in-review page
- Dark/light mode, animations, caching, rate limiting, SEO

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · Recharts · Octokit GraphQL · html-to-image · QRCode

## Setup

```bash
npm install
cp .env.example .env.local
```

Add a GitHub token (recommended):

```env
GITHUB_TOKEN=ghp_your_token_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Without a token, GitHub’s unauthenticated rate limit (~60 requests/hour) applies.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | ESLint |

## API

- `GET /api/analyze?username=octocat` — full DNA JSON
- `GET /api/compare?a=octocat&b=torvalds` — comparison JSON

## Deploy on Vercel

1. Push the repo to GitHub
2. Import in Vercel
3. Set `GITHUB_TOKEN` and `NEXT_PUBLIC_APP_URL`
4. Deploy

## Notes

- Responses are cached in-memory for 30 minutes per instance
- Analysis uses public data only — no OAuth required
- Scores like coffee, chaos, and CTO likelihood are humorous estimates
