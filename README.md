# PlacePrep AI

**Prepare Smarter. Get Placed Faster.**

PlacePrep AI is a placement and academic preparation platform intended to help engineering students study effectively, practice assessments, prepare for interviews, and track their progress.

> **Development status:** Frontend foundation implemented. The backend, persistent accounts, AI features, and student-facing modules are not yet available.

## The problem

Students often prepare for semester exams, placement assessments, and interviews using scattered resources. They may have difficulty locating previous-year papers, organizing practice, and identifying areas where they need to improve.

PlacePrep AI aims to bring these activities together in one focused application, initially serving RGPV engineering students.

## Current implementation

- Responsive homepage with Navbar, Hero, Features, CTA, Resources, About, and Footer
- Charcoal and Lavender design system using global CSS variables
- Category filtering for homepage learning-resource cards
- React Router navigation for the homepage, login, and registration
- Login interface with controlled inputs and password visibility toggle
- Registration interface and shared authentication styles
- Custom 404 page for unknown routes

The login and registration forms are frontend interfaces only. They do not create accounts or authenticate users.

## Version 1 roadmap

| Module | Planned functionality | Status |
| --- | --- | --- |
| Registration and login | Secure accounts and authentication | UI implemented; backend pending |
| Student dashboard | Preparation overview and recent activity | Planned |
| Learning resources | Technical study materials and authorized RGPV PYQs | Homepage preview; full module planned |
| Practice and MCQ tests | Topic-wise practice and assessments | Planned |
| Test results | Scores, answers, and attempt history | Planned |
| AI mock interview | Technical and HR interview practice with feedback | Planned |
| Performance analytics | Progress and weak-topic tracking | Planned |
| Student profile | Account information and settings | Planned |

**Version 2:** AI-assisted coding lab, after the core MVP is complete.

## Technology stack

| Layer | Technology | Status |
| --- | --- | --- |
| Frontend | React, JavaScript, CSS, Vite | In use |
| Routing | React Router | In use |
| Icons | Lucide React | In use |
| Backend | Node.js, Express.js, REST APIs | Planned |
| Database | MongoDB, Mongoose | Planned |
| Authentication | Password hashing and JWT | Planned |
| AI integration | Interview question generation and feedback | Planned |

## Getting started

### Prerequisites

- A compatible Node.js version (Node.js 24 is recommended for this project)
- npm and Git

Clone the repository and start the frontend:

```bash
git clone https://github.com/codeWizard28/placeprep-ai.git
cd placeprep-ai/frontend
npm ci
npm run dev
```

Open the local URL shown by Vite, typically `http://localhost:5173`.

On Windows PowerShell, if script execution prevents npm from running, use `npm.cmd ci` and `npm.cmd run dev`.

Useful commands:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
placeprep-ai/
├── .gitignore
├── README.md
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Auth.css
    │   │   ├── NotFound.jsx
    │   │   └── NotFound.css
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## Available routes

| Route | Page |
| --- | --- |
| `/` | Homepage |
| `/login` | Login interface |
| `/register` | Registration interface |
| `*` | Page not found |

## Development approach

The project is being developed incrementally: complete the student-facing frontend, then implement REST APIs, database models, secure authentication, and AI integration. After integration, the goal is to test with students and refine the platform based on their feedback.

RGPV question papers will be shared only where permission or an authorized public source is available. No real credentials or personal student records are required to run the current frontend.

## Author

**Mohd Umar Qureshi** — B.Tech CSE (AI & ML), Class of 2027

[GitHub](https://github.com/codeWizard28) · [LinkedIn](https://www.linkedin.com/in/mohd-umar-qureshi-266810296)
