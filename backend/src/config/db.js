import pkg from "pg";
const { Pool, Client } = pkg; // we are not direcly importing from pfg because pg is commonJS module which does not allows direct import
// so we need to destructure Pool in order to use it
import dotenv from "dotenv";
dotenv.config();

const pool = new Pool(
  process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
      }
    : {
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT) || 5432,
      },
);

pool.on("error", (error) => {
  console.error("Database error:", error.message);
});

export default pool;
