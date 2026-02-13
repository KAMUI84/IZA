// src/config/db.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();
// console.log(`DB Connection Config: host=${process.env.DB_HOST}, port=${process.env.DB_PORT}, user=${process.env.DB_USER}, database=${process.env.DB_NAME}`);
export const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: "",
    database: process.env.DB_NAME || "iwacu",
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_POOL_LIMIT || 10),
    queueLimit: 0,
});

export async function dbHealthCheck() {
    const conn = await pool.getConnection();

    try {

        await conn.ping();
        return true;
    } finally {
        conn.release();
    }
}
