# 🧭 SugamPath
### Making accessibility visible. Making communities inclusive.

<p align="center">
  <strong>A community-powered accessibility platform for identifying, reporting, and understanding physical barriers in public spaces.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript" />
  <img src="https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ECF8E?logo=supabase" />
  <img src="https://img.shields.io/badge/Leaflet-Maps-199900?logo=leaflet" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel" />
</p>

---

## ✨ Overview

SugamPath is a web-based accessibility platform designed to help communities identify and report physical barriers that make public spaces difficult to navigate.

From inaccessible pathways to physical obstructions, SugamPath provides a centralized platform where users can submit reports, attach photographs, explore reported barriers on an interactive map, and track the progress of their submissions.

The platform combines geolocation, community participation, cloud-based data management, and AI-assisted image analysis to support more accessible environments.

**Our goal:** Make accessibility information easier to discover, report, and act upon.

## 🚀 Features

### 🗺️ Interactive Accessibility Map
- Explore reported accessibility barriers on an interactive map.
- View geographical locations of submitted reports.
- Uses Leaflet and OpenStreetMap.
- Supports location-based exploration.

### 📸 Community Reporting
- Submit accessibility reports.
- Attach photographs as supporting evidence.
- Associate reports with geographical coordinates.
- Help build a shared database of accessibility concerns.

### 🤖 AI-Assisted Image Analysis
- Uses Google's Gemini Vision API for preliminary image screening.
- Helps assess uploaded images.
- Keeps the Gemini API key on the server side.
- AI results should be treated as suggestions, not verified accessibility assessments.

### 🚶 Walking Route Lookup
- Look up walking routes between locations.
- Explore available route alternatives.
- View estimated distances and travel times.

### 👤 User Dashboard
- Create an account and sign in.
- Access the community dashboard.
- View recent reports.
- Submit and follow up on accessibility reports.

### 🛡️ Administration Dashboard
- Protected administration routes.
- Review and moderate community reports.
- Update report statuses.
- Access overview and insights.

New accounts receive the standard `user` role. Administrator access must be granted manually by the project owner.

---

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 15 | Application framework |
| React 19 | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS 3 | Styling |
| Supabase | Backend services |
| PostgreSQL | Database |
| Supabase Auth | User authentication |
| Supabase Storage | Image storage |
| Leaflet | Interactive maps |
| OpenStreetMap | Map data |
| Gemini Vision | AI-assisted image screening |
| Vercel | Deployment and hosting |

---

## 📋 Prerequisites

Before setting up SugamPath, make sure you have:

- **Node.js:** Version 20.9 or newer.
- **npm:** Installed alongside Node.js.
- **Git:** For cloning the repository.
- **Supabase account:** For database, authentication and storage.
- **Google Gemini API key:** Optional, for AI-assisted image analysis.

Check your installed versions:

```bash
node -v
npm -v
git --version
```

---

## ⚙️ Installation & Local Development

Follow these steps to run SugamPath on your local machine.

### 1. Clone the repository

```bash
git clone https://github.com/sarthaksinghyre-prog/sugamPath.git
```

Navigate into the project directory:

```bash
cd sugamPath
```

### 2. Install dependencies

```bash
npm install
```

This installs the dependencies defined in `package.json` and `package-lock.json`.

### 3. Configure Supabase

SugamPath uses Supabase for authentication, database operations and image storage.

1. Visit [Supabase](https://supabase.com/).
2. Create a new project.
3. Wait for the database to finish provisioning.
4. Open the project's SQL Editor.
5. Execute the SQL script provided in:

```text
supabase/schema.sql
```

This initializes the database structure required by the application.

### 4. Configure environment variables

Create a file named `.env.local` in the root directory.

Copy the following configuration into it:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url

NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

GEMINI_API_KEY=your_gemini_api_key
```

**Where to find these values:**

| Variable | Source |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |
| `GEMINI_API_KEY` | Google AI Studio |

The Gemini key is optional. It is required only for the AI-assisted image analysis functionality.

**Security notes:**
- Never commit `.env.local` to GitHub.
- Never expose your Gemini API key in frontend code.
- Never use your Supabase service-role key in browser code.
- Keep database access protected through Row Level Security (RLS).

### 5. Start the development server

Run:

```bash
npm run dev
```

Once the server starts, open:

**http://localhost:3000**

You should now be able to access the SugamPath application locally.

---

## 👑 Creating the First Administrator

Newly registered accounts are assigned the `user` role by default.

To grant administrator privileges:

**Step 1:** Register an account using the email address you intend to use as the administrator.

**Step 2:** Open your Supabase project and navigate to the SQL Editor.

**Step 3:** Execute the following query, replacing the placeholder with your registered email:

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
    SELECT id
    FROM auth.users
    WHERE email = 'YOUR_ADMIN_EMAIL'
);
```

**Step 4:** Sign out and sign back in.

**Step 5:** Navigate to:

```text
http://localhost:3000/admin
```

You should now have access to the administration dashboard.

Only promote trusted accounts to administrator status.

---

## 🏗️ Project Structure

The repository is organized into the following main directories and configuration files:

```text
sugamPath/
│
├── app/                  # Next.js application routes
│
├── components/           # Reusable UI components
│
├── lib/                  # Shared application utilities
│
├── supabase/             # Supabase database configuration
│
├── MIGRATION_NOTES.md    # Migration documentation
│
├── middleware.ts         # Next.js middleware
│
├── next.config.ts        # Next.js configuration
│
├── package.json          # Dependencies and scripts
│
├── package-lock.json     # Dependency lockfile
│
├── tailwind.config.ts    # Tailwind CSS configuration
│
├── tsconfig.json         # TypeScript configuration
│
├── vercel.json           # Vercel configuration
│
└── README.md             # Project documentation
```

---

## 📦 Available Commands

The following npm scripts are defined in `package.json`:

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |

To create a production build:

```bash
npm run build
```

To run the production build locally:

```bash
npm run start
```

---

## ☁️ Deployment on Vercel

SugamPath is designed to be deployed on [Vercel](https://vercel.com/).

### Step 1: Push your project to GitHub

Make sure your project is committed and pushed to a GitHub repository.

```bash
git add .
git commit -m "Prepare SugamPath for deployment"
git push origin main
```

### Step 2: Import the repository into Vercel

1. Log in to Vercel.
2. Select **Add New → Project**.
3. Import your SugamPath GitHub repository.
4. Allow Vercel to detect the Next.js framework.

### Step 3: Configure environment variables

Open:

```text
Vercel → Project Settings → Environment Variables
```

Add:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
GEMINI_API_KEY
```

Use the same values configured in your local `.env.local` file.

### Step 4: Deploy

Click **Deploy** and wait for the production build to complete.

### Step 5: Configure Supabase authentication URLs

After deployment:

1. Open Supabase Dashboard.
2. Navigate to Authentication → URL Configuration.
3. Set your deployed Vercel domain as the Site URL.
4. Add the appropriate local and production redirect URLs.

Finally, test registration, login, report submission, photograph uploads, AI screening and administrator functionality.

---

## ⚠️ Important Limitations

SugamPath is an accessibility-support platform, not a certified accessibility assessment system.

A few important considerations:

- **Routing:** Public Nominatim and OSRM services are intended for limited use and may impose rate limits.
- **Accessibility:** A walking route does not automatically mean a wheelchair-accessible route. Slopes, surface conditions, curbs and temporary obstructions may not be represented.
- **AI analysis:** Gemini image screening can produce incorrect results. Human verification remains necessary.
- **Data reliability:** Community-submitted reports should be reviewed before being treated as verified information.
- **Security:** Public deployment should include appropriate rate limiting, moderation, privacy policies and monitoring.

### Existing SQLite Data Migration

The previous local SQLite database is not automatically transferred into the Supabase deployment.

The original migration workflow uses `scripts/export_sqlite.py` from the previous project to export records to CSV.

Before importing:

1. Review exported records.
2. Upload the actual image files to the Supabase `report-photos` storage bucket.
3. Update image references to their corresponding storage URLs.
4. Import the reviewed records into the new database.

Local SQLite files are not suitable as persistent shared storage for Vercel serverless deployments.

---

## 🔐 Security

Security is important because SugamPath handles user accounts, location information and uploaded photographs.

Recommended precautions:

- Keep environment secrets out of version control.
- Enable and maintain Supabase Row Level Security.
- Restrict administrator permissions.
- Validate uploaded files and user input.
- Apply appropriate access controls to stored photographs.
- Avoid publishing sensitive personal information in reports.

---

## 🤝 Contributing

Contributions, suggestions and improvements are welcome.

If you want to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your changes locally.
5. Commit and push your branch.
6. Open a Pull Request describing your contribution.

Example:

```bash
git checkout -b feature/your-feature

git add .

git commit -m "Add your feature"

git push origin feature/your-feature
```

---

## 🌍 Vision

Accessibility should not depend on whether someone knows which routes are safe, which facilities are usable, or where physical barriers exist.

SugamPath aims to make that information more visible through technology and community participation.

**A more accessible environment begins with making barriers visible.**

---

## 📄👥 Credits

This project was made with the enormous help from our alumni's site <a href="https://vitsta360.techynar.com/">VITsta 360</a>


---

<p align="center">
  <strong>Built with ❤️ for a more accessible world.</strong>
  <br/>
  <a href="https://github.com/sarthaksinghyre-prog/sugamPath">GitHub Repository</a>
</p>
