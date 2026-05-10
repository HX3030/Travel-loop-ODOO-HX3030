import mysql from 'mysql2/promise';

// Single shared pool – works perfectly with Next.js App Router server actions
const pool = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  database: 'traveloop',
  waitForConnections: true,
  connectionLimit: 10,
  connectTimeout: 5000,
  multipleStatements: false,
});

export default pool;
