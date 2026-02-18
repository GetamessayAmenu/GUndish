require('dotenv').config(); // Load .env

const { Client } = require('pg');

const client = new Client({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

client.connect()
  .then(() => {
    console.log('✅ Database connection successful!');
    return client.end();
  })
  .catch(err => {
    console.error('❌ Database connection failed:');
    console.error(err.message);
  });
