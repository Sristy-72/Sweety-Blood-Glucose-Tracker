import pkg from "pg";
const { Pool, Client } = pkg; // we are not direcly importing from pfg because pg is commonJS module which does not allows direct import
// so we need to destructure Pool in order to use it
import dotenv from "dotenv";
dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});
console.log("Database name:", process.env.DB_NAME);

pool.on("connect", () => {
  console.log("connection pool established with Database");
});

export default pool;
