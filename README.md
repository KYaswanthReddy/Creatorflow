# CreatorFlow

A **MERN stack** creator & brand collaboration platform homepage inspired by [Influish](https://influish.com), featuring separate **`frontend/`**, **`backend/`**, and **`database/`** folders.

## Project Structure

```text
Creatorflow/
├── frontend/     # React 19 + Vite 6 + Tailwind CSS v4 homepage
├── backend/      # Node.js + Express 5 REST API
└── database/     # MongoDB Mongoose schemas, seed fixtures, seed script, Docker Compose
```

## Homepage Features

- **Announcement Bar & Sticky Navbar** with live API/MongoDB connection indicator
- **Hero Section** with interactive Auto-DM & paid campaign preview card
- **Trusted Brands Marquee** and **3-Role Gateways** (Creator / Business / Agency)
- **Interactive Platform Pillars** switcher (*Grow. Earn. Repeat.* / *Hire. Launch. Scale.* / *Manage. Deliver. Grow.*)
- **Live Brand Collaborations Marketplace** with type (`Paid`/`Barter`), category, and search filters plus a working **Apply Now** modal (`POST /api/campaigns/:id/apply`)
- **Auto-DM Studio Preview** with interactive keyword triggers
- **Meta API Safety Showcase**, **4-Stat Metrics Strip**, and **Live Creator Activity Feed**
- **Creator Success Stories** and **0% Commission Pricing Section**
- **Expandable FAQ Accordion** and **Get Started Now** inquiry form (`POST /api/leads`) with live word counter

## Quick Start

### 1. Start MongoDB (Optional)
If MongoDB isn't running locally, the backend gracefully falls back to seeded in-memory data so the homepage still works immediately.

```bash
npm run db:up
```

### 2. Install Dependencies

```bash
npm run install:all
```

### 3. Seed MongoDB (when MongoDB is running)

```bash
npm run db:seed
```

### 4. Run Backend & Frontend

```bash
# Terminal 1 — Express API (http://localhost:5000)
npm run dev:backend

# Terminal 2 — Vite React App (http://localhost:5173)
npm run dev:frontend
```

## Design Inspiration

Styled with an original brand identity (**CreatorFlow**) inspired by Influish's clean light aesthetic, `Plus Jakarta Sans` typography, deep violet-ink contrast (`#0D0A1A`), electric violet (`#6C3BFF`), magenta (`#E91E8C`), and live emerald (`#059669`) accents.

## License

MIT
