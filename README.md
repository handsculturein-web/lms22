# ECA LMS — Learning Management System

**ECA Institute of Ecommerce & Computer Academy — Pindi Gheb**

Production-ready LMS built with React (Vite), Firebase, and Tailwind CSS.

## Features

- **Authentication** — Admin, Teacher, and Student login with role-based access control
- **Admin Dashboard** — Manage students, teachers, courses, fees, content, certificates, and settings
- **Teacher Dashboard** — Mark attendance, upload lessons, create assignments, view students
- **Student Dashboard** — Watch videos, download PDFs, submit assignments, view attendance & fees, download certificates
- **Attendance System** — Daily present/absent tracking with monthly reports and percentage
- **Fee Management** — Total fee, installments, due balance, payment history, printable PDF receipts
- **Certificate System** — Auto-generated PDF certificates with student name, course, and completion date
- **Netlify Ready** — SPA routing configured via `netlify.toml`

## Tech Stack

- React 19 + Vite 6
- Firebase Authentication, Firestore, Storage
- Tailwind CSS 4
- React Router 7
- jsPDF (certificates & receipts)

## Getting Started

### 1. Install dependencies

```bash
cd eca-lms
npm install
```

### 2. Firebase setup

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Email/Password** authentication
3. Create a **Firestore** database
4. Enable **Storage**
5. Copy `.env.example` to `.env` and fill in your Firebase config values

```bash
cp .env.example .env
```

### 3. Deploy Firebase rules

```bash
firebase deploy --only firestore:rules,storage,firestore:indexes
```

Rules and indexes are in the `firebase/` folder.

### 4. Create the first admin user

1. In Firebase Console → Authentication → Add user (email + password)
2. Copy the user's **UID**
3. In Firestore, create document `users/{UID}`:

```json
{
  "email": "admin@eca.edu.pk",
  "role": "admin",
  "name": "ECA Admin",
  "phone": "",
  "active": true
}
```

### 5. Run locally

```bash
npm run dev
```

Open `http://localhost:5173`

## Netlify Deployment

1. Push the repo to GitHub
2. Connect to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variables in Netlify dashboard (all `VITE_FIREBASE_*` vars)

The included `netlify.toml` handles SPA redirects automatically.

## Project Structure

```
eca-lms/
├── public/              # Static assets (ECA favicon/logo)
├── src/
│   ├── components/      # Shared UI components
│   ├── context/         # Auth context
│   ├── firebase/        # Firebase initialization
│   ├── layouts/         # Role-based dashboard layouts
│   ├── pages/           # Auth, Admin, Teacher, Student pages
│   ├── services/        # Firestore & Storage services
│   └── utils/           # Constants, PDF generators
├── firebase/            # Security rules & indexes
├── netlify.toml         # Netlify config
└── .env.example         # Environment template
```

## Branding

- **Colors:** Dark navy (`#0f2d5e`) and white professional theme
- **Logo:** ECA SVG logo included in `EcaLogo` component and favicon
- **Institute:** ECA Institute of Ecommerce & Computer Academy — Pindi Gheb

## License

Private — ECA Institute of Ecommerce & Computer Academy
