import express from "express";
import request from "supertest";
import { describe, test } from "vitest";
import validateReading from "../src/middleware/validateReading.js";

const app = express();

app.use(express.json());

app.post("/readings", validateReading, (req, res) => {
  res.status(200).json({
    message: "Validation passed",
  });
});

const validReading = {
  reading_date: "2026-10-15",
  slot: "MORNING_FASTING",
  value: 120,
};

describe("Reading validation", () => {
  test("Accept valid glucose reading", async () => {
    await request(app).post("/readings").send(validReading).expect(200);
  });

  test("Reject missing glucose value", async () => {
    await request(app)
      .post("/readings")
      .send({ ...validReading, value: null })
      .expect(400);
  });

  test("Reject glucose value below 40", async () => {
    await request(app)
      .post("/readings")
      .send({ ...validReading, value: 39 })
      .expect(400);
  });

  test("Reject glucose value above 600", async () => {
    await request(app)
      .post("/readings")
      .send({ ...validReading, value: 601 })
      .expect(400);
  });

  test("Reject decimal glucose value", async () => {
    await request(app)
      .post("/readings")
      .send({ ...validReading, value: 120.5 })
      .expect(400);
  });

  test("Reject future date", async () => {
    await request(app)
      .post("/readings")
      .send({
        ...validReading,
        reading_date: "2099-01-01",
      })
      .expect(400);
  });

  test("Reject invalid slot", async () => {
    await request(app)
      .post("/readings")
      .send({ ...validReading, slot: "EVENING" })
      .expect(400);
  });
});
