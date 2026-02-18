# Gundish Backend - Complete Setup Guide

## 📋 Prerequisites

- **Node.js** (v18+ recommended)
- **PostgreSQL** (v12+)
- **npm** or **yarn**

---

## 🔧 Step-by-Step Configuration

### 1. Install Dependencies

```bash
npm install
```

---

### 2. PostgreSQL Setup

#### Option A: Using Docker (Recommended)

```bash
# Run PostgreSQL in Docker
docker run --name gundish-db \
  -e POSTGRES_PASSWORD=gundish1 \
  -e POSTGRES_DB=gundish \
  -p 5432:5432 \
  -d postgres:15

# Verify it's running
docker ps
```

#### Option B: Local PostgreSQL

1. Install PostgreSQL on your system
2. Create database and user:

```sql
-- Connect to PostgreSQL as superuser
psql -U postgres

-- Create database
CREATE DATABASE gundish;

-- Create user (optional, or use existing 'postgres' user)
CREATE USER gundish_user WITH PASSWORD 'gundish1';
GRANT ALL PRIVILEGES ON DATABASE gundish TO gundish_user;
```

---

### 3. Environment Configuration

Your `.env` file should look like this:

```env
# App
NODE_ENV=development
PORT=3000

# Database (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres          # ← Must match your PostgreSQL username
DB_PASSWORD=gundish1          # ← Your PostgreSQL password
DB_NAME=gundish               # ← Database name
DB_LOGGING=false              # Set to 'true' to see SQL queries

# JWT (IMPORTANT: Change in production!)
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRES_IN=7d

# Cloudinary (optional - leave commented for now)
# CLOUDINARY_CLOUD_NAME=
# CLOUDINARY_API_KEY=
# CLOUDINARY_API_SECRET=
```

**⚠️ Important:**
- Change `JWT_SECRET` to a strong random string in production
- Ensure `DB_USERNAME`, `DB_PASSWORD`, and `DB_NAME` match your PostgreSQL setup
- `DB_LOGGING=true` is useful for debugging SQL queries

---

### 4. Generate a Strong JWT Secret (Optional but Recommended)

```bash
# Generate a random secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Copy the output and paste it as JWT_SECRET in .env
```

---

### 5. Start the Application

```bash
# Development mode (with hot reload)
npm run start:dev

# Production build
npm run build
npm run start:prod
```

The API will be available at: **http://localhost:3000/api**

---

### 6. Verify Database Connection

When you start the app, TypeORM will automatically:
- ✅ Create all tables (`users`, `listings`, `images`, `user_events`)
- ✅ Set up relationships and indexes

**Check logs for:**
```
TypeORM successfully connected to database
```

If you see connection errors, verify:
- PostgreSQL is running
- `.env` credentials are correct
- Database exists

---

### 7. Create Your First Admin User

#### Method 1: Via API (Recommended)

1. **Register a regular user:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "SecurePass123!",
    "displayName": "Admin User"
  }'
```

2. **Get the user ID from the response**, then promote to admin:

```bash
# Connect to PostgreSQL
psql -U postgres -d gundish

# Update role (replace USER_ID with actual UUID from registration)
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

#### Method 2: Direct SQL

```sql
-- Connect to database
psql -U postgres -d gundish

-- Insert admin user (password hash for "SecurePass123!")
-- Note: This uses bcrypt hash - better to register via API first
INSERT INTO users (id, email, "passwordHash", role, "isBanned", "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'admin@example.com',
  '$2b$10$rQ8K8XxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXx',  -- Replace with actual hash
  'ADMIN',
  false,
  NOW(),
  NOW()
);
```

**Better approach:** Register via API, then update role in DB.

---

### 8. Test the Setup

#### Test Authentication

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123456",
    "displayName": "Test User"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Test123456"
  }'

# Save the accessToken from response, then:
curl http://localhost:3000/api/users/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

#### Test Listings (Public)

```bash
# Get all approved listings
curl http://localhost:3000/api/listings

# Get with filters
curl "http://localhost:3000/api/listings?brand=Nike&minPrice=10&maxPrice=100"
```

---

## 🐛 Troubleshooting

### Database Connection Issues

**Error:** `ECONNREFUSED` or `password authentication failed`

**Solutions:**
1. Check PostgreSQL is running: `docker ps` or `sudo systemctl status postgresql`
2. Verify credentials in `.env` match PostgreSQL
3. Check PostgreSQL allows local connections: `sudo nano /etc/postgresql/*/main/pg_hba.conf`
4. Test connection manually: `psql -U postgres -h localhost -d gundish`

### Port Already in Use

**Error:** `EADDRINUSE: address already in use :::3000`

**Solutions:**
```bash
# Change PORT in .env to another port (e.g., 3001)
# Or kill the process using port 3000:
lsof -ti:3000 | xargs kill -9
```

### TypeORM Synchronize Warnings

**Warning:** `synchronize: true` should not be used in production

**Solution:** For production, set `NODE_ENV=production` in `.env` (synchronize will auto-disable) or use migrations.

### JWT Errors

**Error:** `Invalid or expired token`

**Solutions:**
1. Ensure `JWT_SECRET` is set in `.env`
2. Token might be expired (default: 7 days)
3. Login again to get a new token

---

## 📊 Database Schema Overview

After first run, you'll have:

- **users** - User accounts (email/phone, password hash, role, ban status)
- **listings** - Fashion listings (title, price, brand, size, color, condition, status)
- **images** - Listing images (URLs only, ready for Cloudinary)
- **user_events** - AI-ready event logging (view_listing, search, favorite)

---

## 🚀 Next Steps

1. ✅ Database connected
2. ✅ Admin user created
3. ✅ API responding
4. 🔜 Add Cloudinary integration for image uploads
5. 🔜 Connect frontend
6. 🔜 Add AI microservice integration

---

## 📝 Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NODE_ENV` | No | `development` | `production` disables synchronize |
| `PORT` | No | `3000` | API server port |
| `DB_HOST` | Yes | `localhost` | PostgreSQL host |
| `DB_PORT` | No | `5432` | PostgreSQL port |
| `DB_USERNAME` | Yes | `postgres` | PostgreSQL username |
| `DB_PASSWORD` | Yes | - | PostgreSQL password |
| `DB_NAME` | Yes | `gundish` | Database name |
| `DB_LOGGING` | No | `false` | Enable SQL query logging |
| `JWT_SECRET` | Yes | - | Secret for signing JWT tokens |
| `JWT_EXPIRES_IN` | No | `7d` | Token expiration (e.g., `1h`, `7d`) |

---

## 💡 Tips

- **Development:** Keep `DB_LOGGING=true` to see SQL queries
- **Testing:** Use Postman or Insomnia for API testing
- **Production:** Always set `NODE_ENV=production` and use migrations
- **Security:** Never commit `.env` file (already in `.gitignore`)

---

Need help? Check the main [README.md](./README.md) for API documentation.
