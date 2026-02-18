# Gundish — Fashion Marketplace API

Production-ready NestJS backend for a mini-Jiji style **fashion** marketplace.  
Auth, users, listings, admin moderation, and **AI-ready event logging**.  
*(AI logic and Cloudinary uploads to be added later.)*

---

## Tech Stack

- **Node.js** + **NestJS** (TypeScript)
- **PostgreSQL** + **TypeORM**
- **JWT** auth, **bcrypt** password hashing
- **Role-based access**: `USER`, `SELLER`, `ADMIN`
- **Cloudinary-ready** image handling (env-based; no hardcoded keys)

---

## Project Structure

```
src/
├── auth/           # Register, login, JWT
├── users/          # Profile, ban (admin)
├── listings/       # Fashion listings, images, filters
├── admin/          # Approve/reject listings, ban users
├── events/         # AI-ready: view_listing, search, favorite
└── common/         # Guards, decorators, enums, config
```

---

## Setup

### 🐳 Quick Start with Docker (Recommended)

```bash
# 1. Configure environment
cp .env.example .env
# Edit .env if needed (defaults work for Docker)

# 2. Start everything (PostgreSQL + API)
npm run docker:dev

# API will be available at http://localhost:3000/api
```

**See [DOCKER_SETUP.md](./DOCKER_SETUP.md) for complete Docker guide.**

---

### 💻 Local Development (Without Docker)

### 1. Dependencies

```bash
npm install
```

### 2. Environment

```bash
cp .env.example .env
# Edit .env: DB_*, JWT_SECRET, optionally CLOUDINARY_*
```

### 3. Database

Create a PostgreSQL database and set `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD` in `.env`.  
With `synchronize: true` (default in non-production), TypeORM will create/update tables on startup.

For production, set `NODE_ENV=production` and use migrations instead of `synchronize`.

### 4. Run

```bash
# Development
npm run start:dev

# Production build
npm run build
npm run start:prod
```

API base: **http://localhost:3000/api**

**See [SETUP.md](./SETUP.md) for detailed local setup instructions.**

---

## Main Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | — | Register (email or phone), optional `asSeller=true` |
| POST | `/api/auth/login` | — | Login (email or phone + password) |
| GET | `/api/users/me` | JWT | Current user profile |
| PATCH | `/api/users/me` | JWT | Update profile |
| GET | `/api/listings` | — | Public list (approved only), query: `search`, `brand`, `size`, `color`, `condition`, `minPrice`, `maxPrice`, `limit`, `offset` |
| GET | `/api/listings/:id` | — | Public listing (approved only) |
| GET | `/api/listings/seller/:sellerId` | JWT | Listings by seller (owner or admin) |
| POST | `/api/listings` | JWT, SELLER/ADMIN | Create listing |
| PATCH | `/api/listings/:id` | JWT | Update own listing |
| POST | `/api/events` | — | Log: `view_listing`, `search`, `favorite` (body: `eventType`, `listingId?`, `payload?`) |
| GET | `/api/admin/listings/pending` | JWT, ADMIN | Pending listings |
| PATCH | `/api/admin/listings/:id/status` | JWT, ADMIN | Body: `{ "status": "approved" \| "rejected" }` |
| PATCH | `/api/admin/users/:id/ban` | JWT, ADMIN | Body: `{ "isBanned": true \| false }` |

---

## Auth

- **Register**: `email` or `phone` (E.164-style), `password` (min 8), optional `displayName`, `asSeller=true` for SELLER.
- **Login**: `email` or `phone`, `password`.  
- Response: `{ accessToken, user }`. Use header: `Authorization: Bearer <accessToken>`.

---

## Listings

- **Create** (seller): `title`, `description`, `price`, optional `size`, `color`, `brand`, `condition`, `location`, `images: [{ url, sortOrder? }]` (URLs only; upload via Cloudinary elsewhere).
- **Status**: `pending` → admin approves or rejects. Only `approved` appear in public GET.

---

## Images

- Stored as URLs in `images` table (one-to-many with listing).  
- Set `CLOUDINARY_*` in `.env` when you add an upload flow; see `src/common/config/cloudinary.config.ts`.

---

## AI-Ready Design

- **`user_events`** table: `eventType` (`view_listing`, `search`, `favorite`), `userId`, `listingId`, `payload` (JSON), `createdAt`.
- **Listings**: `views_count`, `favorites_count`; updated when `view_listing` / `favorite` events are sent to `POST /api/events`.
- **POST /api/events** is public. If the request sends a valid `Authorization: Bearer <token>`, `userId` is set via `OptionalJwtGuard`; otherwise `null`. Extensible for a future AI microservice.

---

## Creating an ADMIN

Run in DB or a seed script:

```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'your@email.com';
```

---

## License

MIT.
