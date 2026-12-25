import request from "supertest";
import { describe, test } from "vitest";
import app from "../src/app.js";

describe("Report API authentication", () => {
  test("Reject unauthorized daily report", async () => {
    await request(app).get("/api/reports/daily").expect(401);
  });

  test("Reject unauthorized MTD report", async () => {
    await request(app).get("/api/reports/mtd").expect(401);
  });

  test("Reject unauthorized monthly report", async () => {
    await request(app).get("/api/reports/monthly").expect(401);
  });
});
