# CreatorFlow — Database Layer (MongoDB + Mongoose)

This folder owns all MongoDB schemas, indexes, seed fixtures, and local Docker setup for **CreatorFlow**.

## Structure

- `models/Campaign.js` — Brand collaboration campaign listings (paid & barter)
- `models/Creator.js` — Featured creator success story profiles
- `models/Application.js` — Creator applications submitted to campaigns
- `models/Lead.js` — Homepage inquiry submissions (Creator / Business / Agency)
- `models/Faq.js` — Frequently asked questions shown on the homepage
- `seeds/seedData.js` — Realistic starter fixtures shared with the backend fallback store
- `scripts/seed.js` — Idempotent upsert seed script
- `docker-compose.yml` — Optional local MongoDB 7 container

## Quick Start

```bash
# 1. Start MongoDB locally (or set MONGO_URI to your Atlas URI)
docker compose -f database/docker-compose.yml up -d

# 2. Install dependencies and run the seed script
npm --prefix database install
npm --prefix database run seed
```

Custom connection string:

```bash
MONGO_URI="mongodb+srv://<user>:<pass>@cluster.mongodb.net/creatorflow" npm --prefix database run seed
```
