const mysql = require("mysql2");
const fs = require("fs");
const caCertificate = process.env.DB_SSL_CA_CERT
  ? process.env.DB_SSL_CA_CERT.replace(/\\n/g, '\n')
  : fs.readFileSync(process.env.DB_SSL_CA)
const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 4000),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: {
    ca: caCertificate,
    rejectUnauthorized: true
  },
  waitForConnections: true,
  connectionLimit: 1,
  maxIdle: 1,
  idleTimeout: 60000,
  queueLimit: 0,
  connectTimeout: 30000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});
db.getConnection((err, connection) => {
  if (err) {
    console.error("Database connection failed:", err.message);
    return;
  }
  console.log("TiDB Cloud connected successfully!");
  connection.release();
});
module.exports = db;