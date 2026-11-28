# Sugam_Path
Codeverse 2.0 Hackathon Project by Byte Force


# 🛣️ SugamPath
### AI-Assisted Accessibility Intelligence Platform

**Making streets more accessible, one report at a time.**

SugamPath is a Python-based accessibility intelligence platform designed to help communities identify, document, and understand pedestrian accessibility barriers. It combines AI-assisted image screening, interactive maps, community reporting, route comparison, and accessibility insights in one unified dashboard.

The goal is to make accessibility-related information easier to collect, visualize, and act upon — helping citizens and administrators work towards safer and more inclusive streets.

---

## 🌍 The Problem

Everyday pedestrian infrastructure can create challenges for people with disabilities, elderly citizens, and others with mobility limitations.

Common barriers include:
- Broken or uneven footpaths
- Missing wheelchair ramps
- Blocked pedestrian pathways
- Poor sidewalk conditions
- Accessibility obstacles near public spaces

These problems often go undocumented, making it difficult for communities and local authorities to identify priority areas.

## 💡 Our Solution

SugamPath provides a centralized platform where users can report accessibility barriers, explore reported issues on a map, review street images using AI assistance, and compare walking routes against known community reports.

Instead of treating accessibility as just a navigation problem, SugamPath approaches it as a **community-driven data and infrastructure improvement challenge.**

---

## ✨ Key Features

### 1. 📊 Accessibility Dashboard
- Overview of reported accessibility issues.
- Total, open, and resolved report statistics.
- High-priority issue indicators.
- Report trends and area-level insights.

### 2. 🗺️ Interactive Accessibility Map
- Visualize reported accessibility barriers.
- Filter issues by severity and status.
- Explore the geographical distribution of reports.
- Identify areas that may require attention.

### 3. 🚶 Smart Route Finder
- Search for locations using OpenStreetMap.
- Compare available walking routes.
- Identify routes passing near unresolved community reports.
- Display potential accessibility concerns along a route.

### 4. 🤖 AI-Powered Street Scanner
- Upload a street or footpath photograph.
- Use Gemini Vision for preliminary visual screening.
- Identify visually apparent accessibility barriers.
- Provide AI-assisted observations for further human verification.

### 5. 📢 Citizen Reporting System
- Submit new accessibility complaints.
- Add issue descriptions and locations.
- Provide geographical coordinates.
- Attach supporting photographs.
- Track submitted reports through the platform.

### 6. 📈 Accessibility Audit & Insights
- View a transparent accessibility scoring formula.
- Analyze issue severity and resolution trends.
- Review an accessibility audit checklist.
- Export report data as a CSV file.

### 7. 🛠️ Admin Console
- Review submitted reports.
- Update issue status.
- Add administrative notes.
- Monitor changes in issue resolution statistics.

---

## 🧠 Technology Stack

| Technology | Purpose |
|---|---|
| Python | Core application logic |
| Streamlit | Interactive web interface |
| SQLite | Local database and persistence |
| Gemini Vision API | AI-assisted image screening |
| OpenStreetMap | Location search and map data |
| OSRM | Walking route geometry |
| Folium | Interactive map visualization |
| Pandas | Data processing and analysis |
| Plotly | Dashboard charts and insights |

---

## ⚙️ How It Works

1. **Collect:** Citizens submit accessibility-related reports with descriptions, locations, and optional photographs.
2. **Analyze:** The platform organizes reports and can use Gemini Vision to review uploaded street images.
3. **Visualize:** Reported barriers appear on an interactive map and dashboard.
4. **Compare:** Users explore walking routes and check for nearby unresolved issue reports.
5. **Prioritize:** Severity indicators and accessibility insights help identify areas requiring attention.
6. **Monitor:** Administrators update report statuses and track resolution progress.

---

## 🚀 Getting Started

### Prerequisites

- Python 3.10 or newer
- pip package manager
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone <YOUR-GITHUB-REPOSITORY-URL>
```

### 2. Open the Project Directory

```bash
cd SugamPath-Hackathon
```

### 3. Create a Virtual Environment

```bash
py -m venv .venv
```

### 4. Activate the Environment

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

If PowerShell blocks script activation:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Launch SugamPath

```bash
streamlit run app.py
```

The application should open in your browser at:

`http://localhost:8501`

---

## 🔑 Enable AI Image Analysis

SugamPath supports Gemini Vision for preliminary accessibility-barrier screening.

To enable it:

1. Create an API key through [Google AI Studio](https://aistudio.google.com/).
2. Open the `.streamlit` directory.
3. Copy `secrets.toml.example` and rename the copy to `secrets.toml`.
4. Add your API key:

```toml
GEMINI_API_KEY = "your-real-api-key"
```

5. Restart the Streamlit application.

**Security note:** Never upload your actual `secrets.toml` file or expose your API key in a public GitHub repository.

The AI scanner can still be explored without an API key, but AI analysis will remain unavailable until configured.

---

## 📍 Route Finder: How Accessibility Warnings Work

The route finder uses:

- **OpenStreetMap Nominatim** for location search.
- **OSRM** for walking route geometry.
- Nearby unresolved community reports to identify possible concerns.

The prototype checks whether unresolved report markers are located approximately within 55 metres of sampled route points.

This provides an initial warning system, not a certified accessibility assessment.

It does not currently verify every footpath surface, kerb, ramp, gradient, or temporary obstruction.

---

## 📊 Accessibility Scoring System

SugamPath uses a simple and transparent prototype scoring formula.

The accessibility index starts at **100 points** and deducts points for unresolved reports:

| Issue Severity | Score Deduction |
|---|---:|
| High | 12 points |
| Medium | 6 points |
| Low | 3 points |

The resulting score is intended to help visualize reported accessibility concerns.

It is not an official government rating, engineering assessment, or certified accessibility audit.

---

## 🗄️ Database & Data Management

SugamPath uses SQLite for local data persistence.

- `sugampath.db` stores report information.
- `uploads/` stores uploaded images.
- Demo records populate the dashboard on the first run.
- Community-submitted reports are stored separately from illustrative demo reports.
- CSV export allows users to download the report register.

**Note:** SQLite and local image storage are suitable for the hackathon prototype. A production deployment should use managed database and object-storage services.

---

## 📁 Project Structure

```text
SugamPath-Hackathon/
│
├── app.py
│   └── Main Streamlit application
│
├── database.py
│   └── SQLite database and report management
│
├── services.py
│   └── AI, geocoding and routing services
│
├── requirements.txt
│   └── Python dependencies
│
├── README.md
│   └── Project documentation
│
├── PROJECT_PRESENTATION.md
│   └── Hackathon presentation notes
│
├── .gitignore
│
├── .streamlit/
│   ├── config.toml
│   └── secrets.toml.example
│
└── uploads/
    └── .gitkeep
```

---

## 🌱 Future Scope

SugamPath is designed to be expandable beyond its current hackathon prototype.

Potential future improvements include:

- **Advanced AI Detection:** More detailed detection and classification of accessibility barriers.
- **Verified Accessibility Routing:** Integration with reliable accessibility-specific street and footpath data.
- **Real-Time Issue Tracking:** Notifications when reported issues are updated or resolved.
- **Geographical Expansion:** Support for multiple cities and local administrative areas.
- **Government Integration:** Potential collaboration with municipal authorities for issue resolution.
- **Community Validation:** Allow multiple users to verify, comment on, and update reported barriers.
- **Advanced Analytics:** Identify recurring accessibility problems and infrastructure improvement priorities.
- **Scalable Cloud Backend:** Managed database, secure authentication, and cloud image storage.

---

## ⚠️ Current Limitations

SugamPath is a hackathon prototype and has the following limitations:

- AI image analysis is preliminary and may produce incorrect or incomplete observations.
- Human verification and on-site inspection are necessary before confirming an accessibility barrier.
- Walking routes are not guaranteed to be wheelchair-accessible.
- Illustrative Bhopal demo reports are not verified real-world complaints.
- The accessibility index is a prototype indicator, not an official certification.
- The admin console does not currently include authentication.
- Local SQLite storage and uploaded images are not designed for production-scale multi-user deployment.
- Public geocoding and routing services may have usage limits.

---

## 🎬 Suggested Hackathon Demonstration

A short demonstration can showcase the complete workflow:

1. Open the dashboard and introduce the accessibility problem.
2. Explore the interactive map and filter high-priority reports.
3. Upload a street photograph and demonstrate AI-assisted screening.
4. Submit a new accessibility report.
5. Compare walking routes and explain nearby accessibility warnings.
6. Open the Admin Console and update a report.
7. Download the report register as a CSV file.

---

## 🏆 Project Impact

SugamPath aims to contribute towards:

- More inclusive pedestrian infrastructure.
- Better visibility of accessibility barriers.
- Community participation in identifying public infrastructure problems.
- Data-driven prioritization of accessibility improvements.
- Greater awareness of everyday mobility challenges.

**Our vision:** A city where accessibility is not an afterthought, but a fundamental part of urban infrastructure.

---

## 👥 Project Information

**Project Name:** SugamPath  
**Category:** AI / Machine Learning · Smart Cities · Social Impact · Accessibility Technology  
**Application Type:** Python-based Web Application  
**Development Stage:** Hackathon Prototype

---

*Built with the vision of making every street more accessible, inclusive, and easier to navigate.*
