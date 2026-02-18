#!/bin/bash

# Create PostgreSQL database for Gundish
# Usage: ./scripts/init-db.sh

set -e

# Load environment variables
if [ -f .env ]; then
  export $(cat .env | grep -v '^#' | xargs)
fi

DB_HOST=${DB_HOST:-localhost}
DB_PORT=${DB_PORT:-5432}
DB_USERNAME=${DB_USERNAME:-postgres}
DB_PASSWORD=${DB_PASSWORD:-postgres}
DB_NAME=${DB_NAME:-gundish}

echo "🔌 Connecting to PostgreSQL..."
echo "📦 Creating database '$DB_NAME'..."

# Create database using psql
PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USERNAME -d postgres -c "SELECT 1 FROM pg_database WHERE datname = '$DB_NAME'" | grep -q 1 || \
PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USERNAME -d postgres -c "CREATE DATABASE \"$DB_NAME\""

if [ $? -eq 0 ]; then
  echo "✅ Database '$DB_NAME' created successfully!"
  echo "🎉 You can now start the application with: npm run start:dev"
else
  echo "❌ Failed to create database"
  echo "💡 Make sure PostgreSQL is running and credentials are correct"
  exit 1
fi
