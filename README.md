<div align="center">

# 🟡 SugamPath

### Accessible campus navigation. A more inclusive VIT Bhopal.

**A campus accessibility platform designed to help students, visitors, and people with mobility or visual needs explore VIT Bhopal with greater confidence.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_SugamPath-FACC15?style=for-the-badge&logo=vercel&logoColor=111827)](https://sugampath-nine.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

<br />

🌐 **[Open Live Website](https://sugampath-nine.vercel.app/)** · **[Explore the Repository](https://github.com/zamdam2026/sugampath)**

<br />

> **SugamPath (सुगमपथ)** — because navigating a campus should be easier for everyone.

</div>

---

## ✨ About the Project

Finding your way around a university campus should not be an obstacle in itself.

SugamPath is an accessibility-focused campus navigation and infrastructure-awareness platform built for **VIT Bhopal**. It brings campus location information, accessibility indicators, route discovery, voice assistance, and AI-assisted infrastructure assessment into one interface.

The platform is designed with different accessibility needs in mind. Instead of treating every visitor the same, SugamPath lets people choose an accessibility profile and adapts parts of the experience accordingly.

Beyond navigation, it also provides a Campus Team view for monitoring reported accessibility barriers and tracking their resolution.

### 🎯 The idea

- Make campus information easier to discover.
- Make accessibility information visible before someone reaches a location.
- Offer a more usable interface for people with different needs.
- Help campus teams identify and track infrastructure barriers.
- Explore how AI can assist with preliminary accessibility assessments.

---

## 🚀 Features

### 🧭 1. Accessibility-aware onboarding

Choose a profile when opening the application:

| Profile | Interface adjustments |
|---|---|
| ♿ Wheelchair / Mobility Aid | Prioritises locations marked as having ramps and no steps. |
| 👁️ Blind / Low Vision | Enables high contrast, larger text, and voice assistance. |
| 🚶 Walker / Elder | Enables larger text. |
| 🌐 General Visitor | Standard campus experience. |

The selected profile influences the interface and, where implemented, the ordering of campus locations.

### 📍 2. Campus places directory

Explore campus locations through a searchable directory.

Each location can display:

- Accessibility score.
- Ramp availability.
- Presence of steps.
- Surface information.
- Additional accessibility notes.
- A linked photograph or 360° campus preview, where available.

Wheelchair mode prioritises locations marked as step-free and ramp-accessible.

### 🗺️ 3. Campus route discovery

Select a starting location and destination to explore a campus journey.

The route section includes:

- Location selection.
- A campus map embed.
- Destination accessibility information.
- A link to open walking directions in Google Maps.
- A 360° destination preview when a compatible URL is available.

**Current implementation note:** Google Maps provides the walking directions. SugamPath currently displays accessibility information about the destination; it does not yet calculate a guaranteed step-free route across a custom campus path network.

### 🔊 4. Voice assistance

SugamPath uses the browser's built-in Speech Synthesis API to read out relevant information.

- Read campus location details aloud.
- Hear accessibility information.
- Use English or Hindi voice output, depending on browser voice availability.
- Enable automatic voice assistance through the low-vision profile.

Voice availability and pronunciation depend on the device and installed browser voices.

### 🤖 5. AI-powered accessibility assessment

The AI Check feature uses Google's Gemini API to analyse an uploaded campus photograph.

It is designed to assess two areas:

| Assessment | What it looks for |
|---|---|
| Mobility accessibility | Ramps, steps, slopes, and surface conditions. |
| Visual accessibility | Tactile paving, contrast, lighting, and obstacles. |

The result includes:

- Accessibility score (0–100).
- Overall rating: Easy, Fair, or Poor.
- Mobility observations.
- Visual accessibility observations.
- A suggested maintenance improvement.

There are also sample assessments for demonstration without calling the AI service.

**Important:** AI assessments are preliminary suggestions, not certified accessibility inspections. Results should be reviewed by people familiar with the actual location.

### 🛠️ 6. Campus Team dashboard

A separate Campus Team view provides an overview of accessibility reports stored in Supabase.

It includes:

- Open issue count.
- Issues currently being addressed.
- Resolved issue count.
- Location and problem details.
- Report status updates.
- CSV export of the fix list.

The current interface reads existing reports and allows their status to be updated. A complete public issue-submission workflow is not yet implemented in this repository.

### 🌏 7. English and Hindi

The interface supports two languages:

- English
- हिन्दी

Language selection is available during onboarding and from the main navigation.

---

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | Application framework and API routes |
| [React 19](https://react.dev/) | Interactive user interface |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe application development |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling and responsive layouts |
| [Supabase](https://supabase.com/) | Campus places and report data |
| [Google Gemini](https://ai.google.dev/) | AI-assisted photograph assessment |
| [Leaflet](https://leafletjs.com/) | Mapping library dependency |
| [React Leaflet](https://react-leaflet.js.org/) | React bindings for Leaflet |
| [Google Maps](https://maps.google.com/) | Embedded campus map and external walking directions |
| [Lucide React](https://lucide.dev/) | Interface icons |
| Web Speech API | Browser-based voice assistance |
| [Vercel](https://vercel.com/) | Deployment platform |

---

## 🏗️ How It Works

```mermaid
flowchart TD
    A["Visitor opens SugamPath"] --> B["Select language and accessibility profile"]
    B --> C["Traveller View"]
    C --> D["Search campus places"]
    C --> E["Explore route and campus map"]
    C --> F["Upload campus photograph"]
    D --> G["Supabase: places"]
    E --> G
    F --> H["Next.js API route"]
    H --> I["Google Gemini API"]
    I --> J["Accessibility assessment"]
    C --> K["Campus Team View"]
    K --> L["Supabase: reports"]
    L --> M["Update status / Export CSV"]
```

### Application flow

1. The visitor selects a language and accessibility profile.
2. The application retrieves campus places and reports from Supabase.
3. The interface displays location information based on the selected profile.
4. Route discovery uses the selected locations and Google Maps.
5. The AI Check sends an uploaded photograph to a server-side Next.js API route.
6. The Campus Team view retrieves reports and updates their statuses in Supabase.

---

## 📂 Project Structure

```text
sugampath/
│
├── app/
│   ├── api/
│   │   └── ai-check/
│   │       └── route.ts       # Gemini-powered image analysis API
│   │
│   ├── globals.css            # Global styles and Tailwind import
│   ├── layout.tsx             # Root application layout and metadata
│   └── page.tsx               # Main SugamPath application
│
├── lib/
│   └── supabase.ts            # Supabase client configuration
│
├── public/                    # Static assets
│
├── types/
│   └── database.ts            # TypeScript database interfaces
│
├── .env.local                 # Local environment variables (create this)
├── next.config.ts             # Next.js configuration
├── package.json               # Dependencies and scripts
├── package-lock.json          # Locked dependency versions
└── tsconfig.json              # TypeScript configuration
```

---

## ⚙️ Getting Started

Want to run SugamPath locally? Follow these steps.

### Prerequisites

Make sure you have:

- [Node.js](https://nodejs.org/) **20.9 or newer**
- npm (included with Node.js)
- Git
- A Supabase project
- A Google Gemini API key (only required for live AI image analysis)

### 1. Clone the repository

```bash
git clone https://github.com/zamdam2026/sugampath.git
```

### 2. Enter the project directory

```bash
cd sugampath
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a file named `.env.local` in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder values with credentials from your own projects.

**Where to find them:**

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API / API Keys |
| `GEMINI_API_KEY` | Google AI Studio → Get API key |

Keep `.env.local` private. Never commit API keys or service-role credentials to GitHub.

The two `NEXT_PUBLIC_` variables are intentionally exposed to the browser by Next.js. Use a Supabase publishable/anon key with appropriate Row Level Security policies; never put a service-role key in client-side configuration.

### 5. Set up Supabase

SugamPath expects two database tables:

**`places`**

| Column | Type | Description |
|---|---|---|
| `id` | `text` | Unique place identifier |
| `name` | `text` | Campus location name |
| `lat` | `float8` | Latitude |
| `lng` | `float8` | Longitude |
| `score` | `int4` | Accessibility score |
| `has_ramp` | `bool` | Whether a ramp is available |
| `has_steps` | `bool` | Whether steps are present |
| `surface` | `text` | Surface description |
| `notes` | `text` | Additional accessibility notes |
| `photo_url` | `text` | Optional 360° preview URL |
| `created_at` | `timestamptz` | Creation timestamp |

**`reports`**

| Column | Type | Description |
|---|---|---|
| `id` | `text` | Unique report identifier |
| `place_id` | `text` | Related campus place, nullable |
| `title` | `text` | Issue title |
| `note` | `text` | Additional details, nullable |
| `photo_url` | `text` | Optional photograph URL |
| `ai_score` | `int4` | Optional AI score |
| `status` | `text` | `open`, `working`, or `fixed` |
| `created_by` | `text` | Creator identifier, nullable |
| `created_at` | `timestamptz` | Creation timestamp |

These columns are based on the TypeScript interfaces in `types/database.ts`. Configure matching tables, suitable defaults, and access policies in your own Supabase project before running the application.

**Security:** Configure Row Level Security (RLS) for both tables. Restrict report updates to authorised campus-team users in a production deployment. The current application code should not be treated as a complete authentication or role-authorisation system.

### 6. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

The application should now be running locally.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the local development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

To test the production build:

```bash
npm run build
npm run start
```

---

## 🔐 Environment Variables

| Variable | Required for | Exposure |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Database connection | Public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser-side Supabase client | Public |
| `GEMINI_API_KEY` | AI photograph assessment | Server only |

The AI feature returns an error if `GEMINI_API_KEY` is not configured. The Supabase connection is required for loading the campus directory and report dashboard.

---

## ☁️ Deployment

SugamPath can be deployed on [Vercel](https://vercel.com/).

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the three environment variables in the Vercel project settings.
4. Ensure the Supabase tables and access policies are configured.
5. Deploy the application.

After deployment, test the campus directory, map, voice assistance, AI assessment, and Campus Team dashboard.

**Live deployment:** https://sugampath-nine.vercel.app/

---

## 🧭 Current Scope & Future Improvements

SugamPath is a work in progress. Some useful next steps include:

- [ ] Build a proper campus path network with genuinely step-free route calculation.
- [ ] Add interactive Leaflet markers for individual campus buildings and facilities.
- [ ] Add verified campus photographs and 360° previews for more locations.
- [ ] Add a complete issue-report submission workflow.
- [ ] Add authentication and role-based permissions for Campus Team members.
- [ ] Persist AI assessment results as reviewable maintenance reports.
- [ ] Add image upload and storage through Supabase Storage.
- [ ] Improve screen-reader support, keyboard navigation, and accessibility testing.
- [ ] Add more detailed accessibility attributes, such as path width, slope, tactile paving, and lift availability.
- [ ] Add better loading, empty, and database-error states.

---

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make your changes.
4. Run the project and check your changes.
5. Commit:

   ```bash
   git commit -m "Add: your feature description"
   ```

6. Push your branch:

   ```bash
   git push origin feature/your-feature-name
   ```

7. Open a Pull Request describing your changes.

For major changes, open an issue first to discuss the proposal.

---

## ⚠️ Important Notes

- Campus accessibility information is only as reliable as the data entered into the database. Verify conditions on-site before relying on them.
- Google Maps walking directions are not guaranteed to be wheelchair-accessible or step-free.
- Gemini-generated assessments are advisory and should not replace a professional accessibility audit.
- Do not upload photographs containing identifiable people without appropriate permission.
- A production deployment should use properly configured database access policies and appropriate team authentication.

---

## 💛 Built Around Inclusion

SugamPath is built around a simple belief:

**A campus is truly accessible when everyone can navigate it with confidence.**

Made for the VIT Bhopal campus community.

---

## 👥🛠️ Credits

This project was made with the enormous help from our alumni's site <a href="https://vitsta360.techynar.com/">VITsta 360</a>

<div align="center">

### 🟡 SugamPath · सुगमपथ

**Find your way. Without barriers.**

[Live Website](https://sugampath-nine.vercel.app/) · [GitHub Repository](https://github.com/zamdam2026/sugampath)

</div>
