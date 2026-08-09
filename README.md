# Module 3 — Job Application Tracker, Dashboard, Search & Filter, Profile Management

## Overview
This module implements the career-management side of the AI Resume Analyzer project. It lets users track job applications through their lifecycle, view a summary dashboard of their job-search activity, search/filter/sort their applications, and manage their personal profile and account security.

## Features

### 1. Job Application Tracker
- Add, edit, and delete job applications.
- Each record captures Company, Job Title, Application URL, Date Applied, Status, Location, Salary, Job Type, and Notes.
- Status pipeline: `Applied` → `Interview` → `Offer` / `Rejected`, shown with color-coded badges.

### 2. Dashboard
- Summary stats row (total applications, interviews, offers, etc.).
- SVG-based pipeline chart showing application distribution by status.
- Quick navigation shortcuts into the Job Tracker and Resume Analyzer.
- Recent activity overview.

### 3. Search and Filter Applications
- Free-text search across company, title, notes, and location.
- Status filter tabs (`All`, `Applied`, `Interview`, `Offer`, `Rejected`).
- Job type filter (Remote / On-site / Hybrid).
- Sortable by Date, Company, or Title (ascending/descending).
- Paginated results with an empty-state message when no matches are found.

### 4. Profile Management
- Update full name, professional title, and profile picture (preset avatar options included).
- Secure password change with current-password verification and confirmation matching.
- Toast notifications for success/error feedback on both flows.

## Tech Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js, TypeScript
- **Auth:** Firebase Authentication

## Files in This Module
| File | Purpose |
|---|---|
| `JobTracker.tsx` | Job application CRUD, search, filter, and sort UI |
| `Dashboard.tsx` | Summary stats and pipeline chart |
| `Profile.tsx` | Profile update and password change UI |
| `App.tsx` | Connects UI actions to backend API calls |
| `types.ts` | TypeScript types for `JobApplication`, `JobStatus`, `JobType` |
| `server.ts` | Express routes for job application endpoints |

## How It Works
1. User adds a job application from the Job Tracker or Dashboard shortcut.
2. Frontend sends the data to `POST /api/jobs`; updates go to `PUT /api/jobs/:id`; deletions to `DELETE /api/jobs/:id`.
3. Search, filtering, and sorting are handled entirely client-side for instant results.
4. The Dashboard derives its stats and chart directly from the loaded job/resume data.
5. Profile updates and password changes go through the authenticated user context (`updateProfile`, `changePassword`).

## Setup
1. Install dependencies: `npm install`
2. Add environment variables in a `.env` file (Firebase config) — **never commit `.env`**.
3. Run the development server: `npm run dev`
