import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pool from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
const app = express();
dotenv.config();
const PORT = process.env.PORT || 5000;

// middleware

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

//routes
app.use("/api/auth", authRoutes);

// error handling middleware

// testng postgres connection
app.get("/", async (req, res) => {
  const result = await pool.query(`
    select current_database()`);
  res.json(result.rows);
});

// server running
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
