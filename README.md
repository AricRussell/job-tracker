# Job Tracker

A full-stack web app for tracking job applications — built with Next.js, Prisma, and SQLite.

## Features

- Add, edit, and delete job applications
- Track status: Applied, Phone Screen, Interview, Offer, Rejected
- Dashboard with stats breakdown by status
- Filter by status, sort by date or company
- Link to job postings, notes per application

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Actions)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** SQLite via Prisma ORM

## Getting Started

**Prerequisites:** Node.js 20+

```bash
git clone https://github.com/AricRussell/job-tracker.git
cd job-tracker
npm install
npx prisma db push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Dashboard
│   ├── new/page.tsx      # Add application
│   └── [id]/page.tsx     # Edit application
├── components/
│   ├── ApplicationForm   # Shared create/edit form
│   ├── StatusBadge       # Color-coded status labels
│   ├── FilterBar         # Status filter pills
│   └── DeleteButton      # Confirm-before-delete
└── lib/
    ├── actions.ts         # Server Actions (CRUD)
    └── db.ts              # Prisma client
```
