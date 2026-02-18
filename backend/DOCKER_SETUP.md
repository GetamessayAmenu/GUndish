# 🐳 Docker Setup Guide for Gundish Backend

Complete Docker setup for running the entire stack (PostgreSQL + NestJS API) with one command.

---

## 🚀 Quick Start

### Prerequisites
- **Docker** (v20.10+)
- **Docker Compose** (v2.0+)

### 1. Configure Environment

```bash
# Copy example env file
cp .env.example .env

# Edit .env and set your values (or use defaults)
# Important: Change JWT_SECRET for production!
```

**Key variables:**
- `DB_PASSWORD` - PostgreSQL password (default: `gundish1`)
- `JWT_SECRET` - Secret for JWT tokens (change this!)
- `PORT` - API port (default: `3000`)

### 2. Start Everything

**Development mode (with hot reload):**
```bash
docker-compose -f docker-compose.dev.yml up --build
```

**Production mode:**
```bash
docker-compose up --build
```

### 3. Access the API

- **API:** http://localhost:3000/api
- **PostgreSQL:** localhost:5432

---

## 📋 Docker Compose Files

### `docker-compose.dev.yml` (Development)
- Hot reload enabled
- Source code mounted as volume
- SQL query logging enabled
- Faster startup (no build step)

### `docker-compose.yml` (Production)
- Optimized multi-stage build
- Smaller image size
- Production-ready

---

## 🛠️ Common Commands

### Start Services
```bash
# Development
docker-compose -f docker-compose.dev.yml up

# Production
docker-compose up

# Background mode
docker-compose up -d
```

### Stop Services
```bash
docker-compose down

# Remove volumes (⚠️ deletes database)
docker-compose down -v
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f api
docker-compose logs -f postgres
```

### Rebuild After Code Changes
```bash
# Development (auto-reloads)
docker-compose -f docker-compose.dev.yml up --build

# Production
docker-compose up --build
```

### Access Database
```bash
# Connect to PostgreSQL
docker exec -it gundish-db psql -U postgres -d gundish

# Or from host machine
psql -h localhost -U postgres -d gundish
```

### Execute Commands in API Container
```bash
# Development container
docker exec -it gundish-api-dev sh

# Production container
docker exec -it gundish-api sh

# Run npm commands
docker exec -it gundish-api-dev npm run build
```

---

## 🔧 Configuration

### Environment Variables

All variables from `.env` are automatically loaded. Key ones:

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_USERNAME` | `postgres` | PostgreSQL username |
| `DB_PASSWORD` | `gundish1` | PostgreSQL password |
| `DB_NAME` | `gundish` | Database name |
| `DB_PORT` | `5432` | PostgreSQL port (host) |
| `PORT` | `3000` | API port |
| `JWT_SECRET` | `change-me...` | **Change this!** |
| `DB_LOGGING` | `false` | SQL query logging |

### Database Persistence

Data is stored in Docker volume `postgres_data`. To reset:

```bash
docker-compose down -v
docker-compose up
```

---

## 🐛 Troubleshooting

### Port Already in Use

**Error:** `Bind for 0.0.0.0:3000 failed: port is already allocated`

**Solution:**
```bash
# Change PORT in .env
PORT=3001

# Or stop the process using the port
lsof -ti:3000 | xargs kill -9
```

### Database Connection Failed

**Error:** `ECONNREFUSED` or `connection refused`

**Solution:**
1. Check PostgreSQL is healthy:
   ```bash
   docker-compose ps
   docker-compose logs postgres
   ```

2. Wait for health check (10-30 seconds on first start)

3. Verify environment variables:
   ```bash
   docker-compose exec api env | grep DB_
   ```

### Container Won't Start

**Error:** Container exits immediately

**Solution:**
```bash
# Check logs
docker-compose logs api

# Common issues:
# - Missing .env file
# - Invalid environment variables
# - Build errors (check Dockerfile)
```

### Hot Reload Not Working (Dev Mode)

**Solution:**
1. Ensure you're using `docker-compose.dev.yml`
2. Check volumes are mounted:
   ```bash
   docker-compose -f docker-compose.dev.yml config
   ```
3. Verify file permissions

### Database Data Lost

**Solution:**
- Data persists in `postgres_data` volume
- Only lost if you run `docker-compose down -v`
- To backup:
  ```bash
  docker exec gundish-db pg_dump -U postgres gundish > backup.sql
  ```

---

## 📊 Service Health Checks

### Check Service Status
```bash
docker-compose ps
```

### Health Check Endpoints
- PostgreSQL: Automatic health check (every 10s)
- API: Check logs for startup message

---

## 🔐 Security Notes

### Production Checklist

1. ✅ Change `JWT_SECRET` to a strong random string
2. ✅ Set `NODE_ENV=production` in `.env`
3. ✅ Use strong `DB_PASSWORD`
4. ✅ Don't expose PostgreSQL port publicly (remove `ports` mapping)
5. ✅ Use Docker secrets for sensitive data (production)
6. ✅ Enable SSL/TLS for database connections

### Generate Strong JWT Secret
```bash
# In container or host
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🚀 Production Deployment

### 1. Build Production Image
```bash
docker build -t gundish-api:latest .
```

### 2. Run with Production Compose
```bash
# Set NODE_ENV=production in .env
docker-compose up -d
```

### 3. Use Docker Secrets (Optional)
```yaml
# docker-compose.prod.yml
services:
  api:
    secrets:
      - jwt_secret
      - db_password
secrets:
  jwt_secret:
    file: ./secrets/jwt_secret.txt
  db_password:
    file: ./secrets/db_password.txt
```

---

## 📝 Development Workflow

### Typical Development Cycle

1. **Start services:**
   ```bash
   docker-compose -f docker-compose.dev.yml up
   ```

2. **Make code changes** (auto-reloads in dev mode)

3. **View logs:**
   ```bash
   docker-compose logs -f api
   ```

4. **Test API:**
   ```bash
   curl http://localhost:3000/api/listings
   ```

5. **Stop when done:**
   ```bash
   docker-compose down
   ```

### Database Migrations

When TypeORM creates tables automatically (development), they persist in the volume. For production, use migrations:

```bash
# Generate migration
docker exec gundish-api npm run migration:generate -- -n MigrationName

# Run migration
docker exec gundish-api npm run migration:run
```

---

## 🎯 Next Steps

1. ✅ Docker setup complete
2. ✅ Services running
3. 🔜 Create admin user (see main README)
4. 🔜 Test API endpoints
5. 🔜 Connect frontend

---

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [NestJS Docker Guide](https://docs.nestjs.com/recipes/docker)

---

**Need help?** Check the main [SETUP.md](./SETUP.md) or [README.md](./README.md)
