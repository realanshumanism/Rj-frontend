# RJ Anshuman Portfolio — Frontend

Official web application for **RJ Anshuman (Anshuman Dwivedi)** — Morning Radio Host on **92.7 BIG FM Udaipur**, Stage Anchor, Blogger, and Content Creator.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

---

## Features

- **Public Portfolio Pages:** Home showcase, About, Services, Portfolio & Work (`/work`), Visual Gallery (`/gallery`), Stories & Blogs (`/blog` and `/blog/[slug]`), and Contact / Event Booking (`/contact`).
- **Interactive Media Players:** Built-in radio audio player (`AudioPlayer`) and video reel showcase modal (`VideoModal`).
- **Studio Management Portal (`/admin`):** Protected admin dashboard for managing bookings, blog posts, audio tracks, gallery items, video reels, and career milestones via the Express backend API.
- **Responsive Dark Studio UI:** Optimized across mobile, tablet, and desktop breakpoints.

---

## Tech Stack

- **Framework:** Next.js `16.3.3` (App Router)
- **Language:** TypeScript `^5`
- **UI & Motion:** React `19`, Tailwind CSS `^4`, Lucide React, Framer Motion

---

## Getting Started

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Set your backend API URL in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

> **Security Note:** Never store passwords, JWT secrets, or private API credentials in `.env.local` with the `NEXT_PUBLIC_` prefix, as `NEXT_PUBLIC_*` values are bundled into client-side JavaScript.

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks across `src/` |

---

## Project Structure

```text
frontend/
├── public/                 # Static images and media assets
└── src/
    ├── app/                # Next.js App Router pages (/, /about, /admin, /blog, /contact, /gallery, /services, /work)
    ├── components/         # Reusable UI sections, players, modals, navigation, and forms
    ├── data/               # Fallback seed data and TypeScript types
    └── lib/
        └── api.ts          # REST API client and local synchronization store
```

---

## Deployment

Deployable on **Vercel** or any Node.js hosting platform:

1. Set the Root Directory to `frontend` (or repository root if deploying standalone).
2. Configure `NEXT_PUBLIC_API_URL` to point to your deployed Express backend (`/api/v1`).
3. Run `npm run build`.
