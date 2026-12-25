import request from "supertest";
import { describe, test } from "vitest";
import app from "../src/app.js";

describe("Authentication API", () => {
  test("Register without required fields", async () => {
    await request(app).post("/api/auth/register").send({}).expect(400);
  });

  test("Login without credentials", async () => {
    await request(app).post("/api/auth/login").send({}).expect(400);
  });

  test("Access current user without token", async () => {
    await request(app).get("/api/auth/currentUser").expect(401);
  });
});
