# WASL (وَصْـل) — AI-Guided Relocation & Travel Companion

> **Connecting culture, logistics, language, and digital safety for global travelers, students, and expats.**

WASL is an AI-guided companion built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Google Gemini**, and the **Google Places API**. It transforms free-form natural language travel descriptions into tailored cultural orientations (*Culture Sense*), situational language coaching, verified local places, anti-scam message screening (*Digital Safety*), and a continuous conversational assistant.

---

## 🌟 Key Features

1. **Animated World & Flight Trajectory**: Interactive canvas rendering global connection points and animated flight arcs between origin (e.g., Riyadh) and destination (e.g., Tokyo).
2. **Dynamic Destination Theming**: Automatic atmosphere crossfade (colors, ambient glows, gradients) tailored per destination (Japan, Turkey, Saudi Arabia, UK, France, South Korea, etc.) while preserving the core WASL brand identity.
3. **Intent Extraction & Adaptive Clarification**: Natural language analysis extracting origin, destination, traveler persona, and duration with smart follow-up questions.
4. **Culture Sense**: Nuanced etiquette, unwritten social norms, workplace/university dynamics, and practical Do’s & Don’ts.
5. **Local Language**: Situational guidance with authentic local scripts, phonetic transliteration, browser speech audio synthesis, and polite vs. casual registers.
6. **Religion & Religious Context**: Neutral, descriptive information regarding dietary/Halal options, religious site conduct, and calendar observances, built with strict guardrails (never assumes user beliefs).
7. **Verified Places (Google Places API)**: Live verified neighborhoods, hubs, worship sites, and dining with ratings and photos via a secure server-side photo proxy.
8. **Digital Safety & Scam Screening**: AI threat analysis for suspicious rental offers, visa expeditors, and payment requests with risk levels (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`), psychological trigger detection, and prompt injection defense.
9. **AI Companion Chat**: Real-time conversational agent maintaining session context for all relocation questions.
10. **Bilingual Arabic (RTL) & English (LTR)**: Instant language toggle with typography (`Cairo` & `Inter`) and mirrored layout.
11. **Light / Dark / System Mode**: WCAG AA compliant with dark mode using deep navy surfaces.

---

## 📋 Prerequisites

- **Node.js**: v18.17+ (Tested on v22+)
- **npm** or **yarn** / **pnpm**
- **No external database, Redis, or Docker required** — session state is managed seamlessly in Next.js.

---

## 🚀 Quick Start (Local Development)

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone https://github.com/your-username/wasl.git
cd wasl

# Install dependencies
npm install
```

### 2. Configure Environment Variables

Copy the sample environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and provide your keys:

```env
# LLM Provider Configuration (provider-agnostic)
LLM_PROVIDER=gemini
LLM_API_KEY=your_gemini_api_key_here

# Google Places API (for real places and photos)
GOOGLE_PLACES_API_KEY=your_google_places_api_key_here

# Application
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=30
```

> **Zero Mock Policy**: If API keys are omitted, WASL will run cleanly and display honest, helpful configuration notices and retry states rather than fake or canned mock data.

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Obtaining API Keys

### 1. Google Gemini API Key (`LLM_API_KEY`)
1. Visit [Google AI Studio](https://aistudio.google.com/).
2. Sign in with your Google account.
3. Click **Get API key** -> **Create API key**.
4. Copy the key and set `LLM_API_KEY=AIzaSy...` in your `.env.local`.

### 2. Google Places API Key (`GOOGLE_PLACES_API_KEY`)
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a project or select an existing one.
3. In **APIs & Services**, enable **Places API** (and **Places API (New)**).
4. Go to **Credentials** -> **Create Credentials** -> **API Key**.
5. Set `GOOGLE_PLACES_API_KEY=AIzaSy...` in your `.env.local`.

---

## 🏗️ Project Architecture

```
wasl/
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout with fonts & providers
│   │   ├── page.tsx               # State machine coordinator
│   │   ├── globals.css            # CSS custom properties & animations
│   │   └── api/
│   │       ├── journey/route.ts   # Travel intent extraction
│   │       ├── culture-sense/     # Cultural etiquette engine
│   │       ├── local-language/    # Situational phrases & registers
│   │       ├── religion/          # Neutral religious context
│   │       ├── places/            # Live Google Places API endpoint
│   │       ├── places/photo/      # Secure server photo proxy
│   │       ├── safety-check/      # Digital scam threat analyzer
│   │       └── chat/route.ts      # Contextual assistant chat
│   ├── components/
│   │   ├── background/            # Canvas 2D dynamic globe & flight arcs
│   │   ├── journey/               # Journey input, clarifications, overview
│   │   ├── navigation/            # Header, footer, language & theme toggles
│   │   ├── panels/                # Feature panels (Culture, Language, Safety, etc.)
│   │   └── ui/                    # Reusable button, card, badge, notices
│   ├── context/                   # JourneyContext, ThemeContext, I18nContext
│   ├── i18n/                      # en.ts and ar.ts translation catalogs
│   ├── lib/
│   │   ├── llm/                   # Provider-agnostic LLM adapters (Gemini, OpenAI, Anthropic)
│   │   ├── places/                # Google Places client & session caching
│   │   ├── security/              # Prompt injection defense & sanitization
│   │   └── themes/                # Destination theme tokens & coordinates
│   └── types/                     # TypeScript definitions
├── .env.example
├── .gitignore
├── README.md
├── package.json
└── tailwind.config.ts
```

---

## 🚢 Deploying to Vercel

1. Push your repository to GitHub / GitLab.
2. Go to [vercel.com](https://vercel.com/) and click **Add New Project**.
3. Import your `wasl` repository.
4. In the **Environment Variables** section, add:
   - `LLM_PROVIDER`: `gemini`
   - `LLM_API_KEY`: *(your Gemini key)*
   - `GOOGLE_PLACES_API_KEY`: *(your Google Places key)*
   - `NODE_ENV`: `production`
5. Click **Deploy**. Vercel will automatically build and publish your public URL!

---

## 🧪 Testing & Verification

- **Build verification**: `npm run build`
- **Linting check**: `npm run lint`
- **Language test**: Toggle between English (LTR) and Arabic (RTL) to verify text direction, mirroring, and font rendering.
- **Theme test**: Switch between Light, Dark, and System modes to check WCAG contrast.
- **Safety test**: Paste suspicious messages into Digital Safety to verify risk scoring and prompt injection protection.
