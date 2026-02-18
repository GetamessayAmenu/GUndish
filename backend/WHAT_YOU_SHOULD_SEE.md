# ✅ What You Should See When Everything Works

## 🚀 Server Startup

When you run `npm run start:dev`, you should see:

```
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [NestFactory] Starting Nest application...
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [InstanceLoader] TypeOrmModule dependencies initialized +XXms
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [InstanceLoader] PassportModule dependencies initialized +0ms
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [InstanceLoader] ConfigModule dependencies initialized +0ms
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [InstanceLoader] AppModule dependencies initialized +0ms
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [InstanceLoader] JwtModule dependencies initialized +1ms
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [InstanceLoader] TypeOrmCoreModule dependencies initialized +XXms
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [RoutesResolver] AuthController {/api/auth}: +Xms
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [RouterExplorer] Mapped {/api/auth/register, POST} route +Xms
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [RouterExplorer] Mapped {/api/auth/login, POST} route +Xms
... (more routes)
[Nest] XXXXX  - 01/23/2026, 2:00:00 PM     LOG [NestApplication] Nest application successfully started +XXms

Gundish API running at http://localhost:3000/api
```

**✅ Key indicators:**
- No `ERROR` messages
- "Nest application successfully started"
- "Gundish API running at http://localhost:3000/api"

---

## 🌐 API Endpoint Responses

### 1. Root Endpoint: `GET http://localhost:3000/api`

**What you should see:**
```json
{
  "message": "Gundish Fashion Marketplace API",
  "version": "1.0.0",
  "endpoints": {
    "auth": "/api/auth",
    "users": "/api/users",
    "listings": "/api/listings",
    "events": "/api/events",
    "admin": "/api/admin"
  },
  "docs": "See README.md for API documentation"
}
```

**Test it:**
```bash
curl http://localhost:3000/api
```

---

### 2. Health Check: `GET http://localhost:3000/api/health`

**What you should see:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-23T14:00:00.000Z"
}
```

**Test it:**
```bash
curl http://localhost:3000/api/health
```

---

### 3. Register User: `POST http://localhost:3000/api/auth/register`

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "displayName": "John Doe"
}
```

**What you should see (success):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "phone": null,
    "role": "USER"
  }
}
```

**What you should see (error - email exists):**
```json
{
  "statusCode": 409,
  "message": "Email already registered",
  "error": "Conflict"
}
```

**Test it:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123456","displayName":"Test User"}'
```

---

### 4. Login: `POST http://localhost:3000/api/auth/login`

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**What you should see (success):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "phone": null,
    "role": "USER"
  }
}
```

**What you should see (error - wrong password):**
```json
{
  "statusCode": 401,
  "message": "Invalid credentials",
  "error": "Unauthorized"
}
```

**Test it:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123456"}'
```

---

### 5. Get Current User: `GET http://localhost:3000/api/users/me`

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**What you should see (success):**
```json
{
  "id": "uuid-here",
  "email": "user@example.com",
  "phone": null,
  "role": "USER",
  "isBanned": false,
  "displayName": "John Doe",
  "avatarUrl": null,
  "location": null,
  "createdAt": "2026-01-23T14:00:00.000Z",
  "updatedAt": "2026-01-23T14:00:00.000Z"
}
```

**What you should see (error - no token):**
```json
{
  "statusCode": 401,
  "message": "Invalid or expired token",
  "error": "Unauthorized"
}
```

**Test it:**
```bash
# First get a token from login, then:
curl http://localhost:3000/api/users/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### 6. Get Listings: `GET http://localhost:3000/api/listings`

**What you should see (success - empty initially):**
```json
{
  "items": [],
  "total": 0
}
```

**What you should see (with listings):**
```json
{
  "items": [
    {
      "id": "uuid-here",
      "title": "Vintage Denim Jacket",
      "description": "Great condition...",
      "price": "45.00",
      "size": "M",
      "color": "Blue",
      "brand": "Levi's",
      "condition": "Good",
      "location": "Addis Ababa",
      "status": "approved",
      "viewsCount": 10,
      "favoritesCount": 2,
      "sellerId": "uuid-here",
      "seller": {
        "id": "uuid-here",
        "displayName": "Seller Name"
      },
      "images": [
        {
          "id": "uuid-here",
          "url": "https://example.com/image.jpg",
          "sortOrder": 0
        }
      ],
      "createdAt": "2026-01-23T14:00:00.000Z",
      "updatedAt": "2026-01-23T14:00:00.000Z"
    }
  ],
  "total": 1
}
```

**Test it:**
```bash
curl http://localhost:3000/api/listings
```

---

### 7. Create Listing: `POST http://localhost:3000/api/listings`

**Headers:**
```
Authorization: Bearer YOUR_ACCESS_TOKEN (must be SELLER or ADMIN)
```

**Request:**
```json
{
  "title": "Vintage Denim Jacket",
  "description": "Great condition, barely worn",
  "price": 45.00,
  "size": "M",
  "color": "Blue",
  "brand": "Levi's",
  "condition": "Good",
  "location": "Addis Ababa",
  "images": [
    {
      "url": "https://example.com/image.jpg",
      "sortOrder": 0
    }
  ]
}
```

**What you should see (success):**
```json
{
  "id": "uuid-here",
  "title": "Vintage Denim Jacket",
  "description": "Great condition, barely worn",
  "price": "45.00",
  "status": "pending",
  "viewsCount": 0,
  "favoritesCount": 0,
  "seller": { ... },
  "images": [ ... ],
  "createdAt": "2026-01-23T14:00:00.000Z"
}
```

**What you should see (error - not seller):**
```json
{
  "statusCode": 403,
  "message": "Insufficient permissions",
  "error": "Forbidden"
}
```

---

### 8. Log Event: `POST http://localhost:3000/api/events`

**Request:**
```json
{
  "eventType": "view_listing",
  "listingId": "uuid-here",
  "payload": {
    "source": "homepage"
  }
}
```

**What you should see (success):**
```json
{
  "id": "uuid-here",
  "eventType": "view_listing",
  "userId": null,
  "listingId": "uuid-here",
  "payload": {
    "source": "homepage"
  },
  "createdAt": "2026-01-23T14:00:00.000Z"
}
```

---

## 🧪 Quick Test Script

Run the automated test script:

```bash
./test-api.sh
```

This will test all endpoints and show you what's working.

---

## ✅ Success Checklist

- [ ] Server starts without errors
- [ ] `GET /api` returns API info
- [ ] `GET /api/health` returns `{"status":"ok"}`
- [ ] `POST /api/auth/register` creates user and returns token
- [ ] `POST /api/auth/login` returns token
- [ ] `GET /api/users/me` with token returns user info
- [ ] `GET /api/listings` returns `{"items":[],"total":0}` (or listings)
- [ ] `POST /api/events` logs events successfully

---

## 🐛 Common Issues

### Database Connection Error
```
ERROR [TypeOrmModule] Unable to connect to the database
```
**Fix:** Run `npm run db:create` first

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Fix:** Kill the process: `lsof -ti:3000 | xargs kill -9`

### 401 Unauthorized
```
"message": "Invalid or expired token"
```
**Fix:** Login again to get a new token

### 404 Not Found
```
"message": "Cannot GET /ap"
```
**Fix:** Use `/api` not `/ap` - the base path is `/api`

---

## 📊 Database Verification

Check if tables were created:

```bash
# Connect to database
psql -U postgres -d gundish

# List tables
\dt

# Should see:
# - users
# - listings
# - images
# - user_events
```

---

**Everything working?** 🎉 You're ready to build your fashion marketplace!
