# ALGORAVE 🎵⚡

**Vibe to Livecode** - A social music platform where you describe your vibe, AI generates Strudel code, and you play, mutate, and share algorithmic music.

![ALGORAVE](https://img.shields.io/badge/ALGORAVE-Vibe%20to%20Livecode-00ff00?style=for-the-badge)

## Features

- 🎹 **Prompt-to-Music**: Describe your vibe in natural language, get playable Strudel code
- 🌊 **Real-time Waveform**: Beautiful visualizations powered by Web Audio API
- 🔧 **One-Click Mutations**: Transform your track with buttons like "Harder Kick", "Add Swing"
- 💻 **View/Edit Code**: Power users can dive into the Strudel patterns
- 📡 **Social Feed**: Discover, like, save, and remix tracks from other creators
- 🔄 **Remix Trees**: Fork any track and make it your own with full attribution
- 🏆 **Daily Challenges**: Compete with constraints for creative fun

## Tech Stack

- **Frontend**: React + Vite + TypeScript + Tailwind CSS
- **Audio**: Strudel (Tidal Cycles for the browser) in sandboxed iframe
- **Backend**: Supabase (Postgres + Auth + Edge Functions + Storage)
- **AI**: Claude or GPT for code generation via Edge Functions
- **State**: Zustand + React Query

## Quick Start

### Prerequisites

- Node.js 18+
- Supabase CLI (optional, for local development)
- An Anthropic or OpenAI API key (for AI generation)

### Installation

```bash
# Clone and install
cd AlgoRave
npm install

# Set up environment
cp .env.example .env
# Edit .env with your Supabase credentials

# Start development server
npm run dev
```

### Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)

2. Run the database migration:
   ```bash
   npx supabase db push
   ```

3. Deploy Edge Functions:
   ```bash
   npx supabase functions deploy generate
   npx supabase functions deploy mutate
   ```

4. Set Edge Function secrets in Supabase Dashboard:
   - `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`

5. Enable Google OAuth (optional):
   - Add Google provider in Supabase Auth settings
   - Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`

## Project Structure

```
algorave/
├── src/
│   ├── components/
│   │   ├── audio/          # Strudel sandbox, waveform, transport
│   │   ├── editor/         # Prompt box, code editor, mutations
│   │   ├── track/          # Track cards, comments, remixes
│   │   ├── social/         # Like, share, save buttons
│   │   └── layout/         # Navbar, auth modal
│   ├── pages/              # Route pages
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Supabase client, API functions
│   ├── stores/             # Zustand stores
│   └── types/              # TypeScript types
├── supabase/
│   ├── migrations/         # Database schema
│   └── functions/          # Edge functions (generate, mutate)
└── public/
    └── strudel-sandbox.html  # Sandboxed Strudel runtime
```

## How It Works

1. **User enters a prompt** → "dark techno with acid bassline, 130 bpm"

2. **Edge Function calls LLM** → Generates structured Strudel code with metadata

3. **Code runs in sandboxed iframe** → Strudel evaluates the pattern safely

4. **Web Audio API captures waveform** → AnalyserNode feeds visualization

5. **User can mutate** → LLM applies controlled transformations

6. **Publish to feed** → Track saved to Supabase with RLS protection

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/functions/v1/generate` | POST | Generate Strudel code from prompt |
| `/functions/v1/mutate` | POST | Apply mutation to existing code |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key (public) |
| `ANTHROPIC_API_KEY` | Claude API key (Edge Function secret) |
| `OPENAI_API_KEY` | OpenAI API key (Edge Function secret) |

## Development

```bash
# Start dev server
npm run dev

# Type checking
npm run type-check

# Build for production
npm run build

# Preview production build
npm run preview
```

## License

MIT

---

Made with 🎵 and ⚡ by the ALGORAVE team
