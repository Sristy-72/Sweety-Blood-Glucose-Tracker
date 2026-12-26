import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import readingRoutes from "./routes/readingRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

// Routes
// authentication routes
app.use("/api/auth", authRoutes);

// readings routes
app.use("/api/readings", readingRoutes);

// report routes
app.use("/api/reports", reportRoutes);

// Health check route
app.get("/api/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
    message: "Sweety backend is running",
  });
});

app.get("/", (req, res) => {
  res.send("Sweety API is running");
});

export default app;
