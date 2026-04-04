const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

pool.query("SELECT 1")
  .then(() => console.log("PostgreSQL Connected "))
  .catch(err => console.log("PostgreSQL error :", err.message));

pool.on("error", (err) => {
  console.error("Unexpected DB error:", err.message);
});

module.exports = pool;
