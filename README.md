# AURA AI Career Guidance Engine v2.0

![Version](https://img.shields.io/badge/Version-2.0.0-6366f1)
![Stack](https://img.shields.io/badge/Stack-Express%20%2B%20SQLite3-10b981)
![Modules](https://img.shields.io/badge/Modules-8%20Interactive%20Tools-f59e0b)
![Port](https://img.shields.io/badge/Port-3006-blue)

**AURA v2.0** is an upgraded full-stack career intelligence suite built on **Express** and **SQLite**. Moving beyond basic course lookups and profile matching, v2.0 introduces dedicated **Skill Gap & 3-Month Roadmap generation**, **Role-Specific Interview Prep**, **Salary Trajectory Prediction**, and an interactive **AI Career Counselor**—all running locally with zero external API dependencies.

---

## What's Inside v2.0

### Career Intelligence & Planning
- **AI Career Matcher (`POST /api/guidance`)**: Scores career fits against qualification level (`10th` through `PhD`), stream alignment (`+15` match bonus / `-20` mismatch penalty), skill overlap, and academic marks/CGPA.
- **Skill Gap Analyzer & 3-Month Roadmap (`POST /api/skill-gap`)**: Compares a user's current skills against target role requirements (`required_skills` + `skills_to_acquire`), calculates readiness percentage, and splits missing skills into a 3-month execution plan alongside related database courses.
- **Salary Trajectory Predictor (`POST /api/salary-predictor`)**: Estimates entry, average, and senior compensation (`LPA`) and builds a 5-year progression curve factored by years of experience, location tier (`Tier 1 Metro` vs `Tier 2 City`), and skill rating.

### Learning, Prep & Hiring
- **AI Counselor Chatbot (`POST /api/chat`)**: Conversational assistant answering queries on post-10th/12th streams, salary benchmarks, interview tips, and matched roles with dynamic follow-up suggestion chips.
- **Role-Specific Interview Prep (`GET /api/interview-prep`)**: Curated technical, database, ML, finance, and behavioral Q&A bank tailored to target roles with keyword checklists.
- **Smart Course Explorer (`GET /api/courses`, `POST /api/courses`, `POST /api/courses/generate`)**: Includes automatic course deduplication and ITI certification trade normalization (`COPA`, `Mechanical Fitter`, `Electrical`, `Draftsman Civil`, `Welder`).
- **1,020+ Company Job Directory (`GET /api/companies`, `POST /api/apply`, `GET /api/applications`)**: Procedurally generated multi-city corporate listings with SQLite-backed job application tracking.

---

## Architecture & Directory Map

```text
ai-career-guidance-2.0/
├── server.js               # Express server (port 3006), v2 AI endpoints & 1,020-company generator
├── database.js             # SQLite initialization & automatic seeding from public/data.js
├── careers.db              # Embedded SQLite database (courses, careers_meta, applications)
├── public/
│   ├── index.html          # 8-tab sidebar UI (Dashboard, Matcher, Explorer, Directory,
│   │                       #   Skill Gap & Roadmap, Interview Prep, Salary Predictor, AI Assistant)
│   ├── app.js              # Client-side navigation, form handlers, and API calls
│   ├── data.js             # Seed course catalog and career metadata
│   └── styles.css          # Dark/modern dashboard styling
├── verify-backend.js       # Backend test runner
├── run.bat                 # Windows launcher (sets PORT=3006)
├── RUN_ON_ANY_PC.bat       # Portable Windows launcher
└── package.json            # Dependencies: express, sqlite3, cors
```

---

## Running Locally

### Prerequisites
- **Node.js** (or portable `node.exe` via `PortableTools`)

### Standard Setup

```bash
npm install
npm start
```

The server starts on **`http://localhost:3006`** (configurable via `PORT` environment variable).

### Windows Batch Launch

Run **`run.bat`** or **`RUN_ON_ANY_PC.bat`** to start the server on port `3006` and open `http://127.0.0.1:3006` in your default browser.

### Verification Tests

```bash
npm test
```

---

## API Endpoints Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/guidance` | `POST` | Match user profile against careers with score breakdown |
| `/api/skill-gap` | `POST` | Compute acquired/missing skills and 3-month roadmap |
| `/api/salary-predictor` | `POST` | Estimate salary range (`LPA`) and 5-year curve |
| `/api/interview-prep` | `GET` | Retrieve role-filtered interview Q&As (`?role=...`) |
| `/api/chat` | `POST` | Query the built-in career counselor assistant |
| `/api/courses` | `GET` / `POST` | Search/deduplicate courses or add a new course |
| `/api/courses/generate` | `POST` | Generate course details & sync career metadata |
| `/api/companies` | `GET` | Filter & paginate generated job openings |
| `/api/apply` & `/api/applications` | `POST` / `GET` | Submit and inspect job applications |
