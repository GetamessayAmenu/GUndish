#!/usr/bin/env node

/**
 * Creates the PostgreSQL database if it doesn't exist.
 * Run this before starting the app for the first time.
 */

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

// Simple .env parser (no dependency needed)
function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) return {};
  
  const env = {};
  const content = fs.readFileSync(envPath, 'utf8');
  content.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...valueParts] = trimmed.split('=');
      if (key && valueParts.length > 0) {
        env[key.trim()] = valueParts.join('=').trim();
      }
    }
  });
  return env;
}

const env = loadEnv();
Object.assign(process.env, env);

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: 'postgres', // Connect to default 'postgres' database first
};

const dbName = process.env.DB_NAME || 'gundish';

async function createDatabase() {
  const client = new Client(config);

  try {
    console.log('🔌 Connecting to PostgreSQL...');
    await client.connect();
    console.log('✅ Connected to PostgreSQL');

    // Check if database exists
    const result = await client.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [dbName]
    );

    if (result.rows.length > 0) {
      console.log(`✅ Database "${dbName}" already exists`);
      process.exit(0);
    }

    // Create database
    console.log(`📦 Creating database "${dbName}"...`);
    await client.query(`CREATE DATABASE "${dbName}"`);
    console.log(`✅ Database "${dbName}" created successfully!`);
    console.log('\n🎉 You can now start the application with: npm run start:dev');

  } catch (error) {
    if (error.code === '42P04') {
      console.log(`✅ Database "${dbName}" already exists`);
    } else {
      console.error('❌ Error creating database:', error.message);
      console.error('\n💡 Make sure:');
      console.error('   1. PostgreSQL is running');
      console.error('   2. DB_USERNAME and DB_PASSWORD in .env are correct');
      console.error('   3. User has CREATE DATABASE permission');
      process.exit(1);
    }
  } finally {
    await client.end();
  }
}

createDatabase();
