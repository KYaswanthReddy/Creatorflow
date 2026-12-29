# CreatorFlow — Backend API (Express + Node.js)

REST API powering the CreatorFlow homepage, brand campaign catalog, applications, creator stories, FAQs, platform stats, and lead inquiries.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service status and active database mode (`mongodb` or `in-memory-fallback`) |
| `GET` | `/api/campaigns` | List active campaigns (`?type=Paid\|Barter&category=...&search=...`) |
| `GET` | `/api/campaigns/:id` | Fetch a single campaign by MongoDB `_id` or `slug` |
| `POST` | `/api/campaigns/:id/apply` | Submit a creator application to a campaign |
| `GET` | `/api/creators` | List featured creator success stories |
| `GET` | `/api/faqs` | List ordered FAQ items |
| `GET` | `/api/stats` | Platform metrics and live activity feed |
| `GET` | `/api/leads` | View submitted inquiry leads |
| `POST` | `/api/leads` | Submit the homepage "Get Started Now" inquiry form |

## Running Locally

```bash
cp backend/.env.example backend/.env
npm --prefix database install
npm --prefix backend install
npm --prefix backend run dev
```
