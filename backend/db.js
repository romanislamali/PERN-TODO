// Import the 'Pool' object from the 'pg' (node-postgres) library to manage database connections
const Pool = require("pg").Pool;

// Load environment variables (like passwords and ports) from our hidden .env file so we can read them
require('dotenv').config();

// Create a new connection pool instance using our private environment credentials
const pool = new Pool({
  user: process.env.DB_USER,         // The username used to log into Postgres (usually 'postgres')
  password: process.env.DB_PASSWORD, // The protective password for the Postgres user
  host: process.env.DB_HOST,         // Where the database lives physically (usually localhost)
  port: process.env.DB_PORT,         // The port the database runs and listens on (default is 5432)
  database: process.env.DB_DATABASE, // The specific database section we want to connect to ('pern_todo')
});

// Export this entire pool setup so other files (like our main index.js) can import it easily and run SQL queries
module.exports = pool;
