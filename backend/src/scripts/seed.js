import "dotenv/config";
import bcrypt from "bcrypt";
import pool from "../config/db.js";

const seedDatabase = async () => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Create demo user
    const name = "Demo User";
    const email = "demo@sweety.com";
    const password = "Demo@123";

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await client.query(
      `
      INSERT INTO users (name, email, password_hash)
      VALUES ($1, $2, $3)
      ON CONFLICT (email)
      DO UPDATE SET password_hash = EXCLUDED.password_hash
      RETURNING id
      `,
      [name, email, hashedPassword],
    );

    const userId = user.rows[0].id;

    // Sample readings
    const readings = [
      ["2026-09-01", "MORNING_FASTING", 100],
      ["2026-09-10", "AFTER_BREAKFAST", 145],
      ["2026-09-15", "AFTER_LUNCH", 160],
      ["2026-09-20", "AFTER_DINNER", 135],

      ["2026-10-01", "MORNING_FASTING", 105],
      ["2026-10-05", "AFTER_BREAKFAST", 140],
      ["2026-10-10", "AFTER_LUNCH", 150],

      ["2026-10-15", "MORNING_FASTING", 110],
      ["2026-10-15", "AFTER_BREAKFAST", 145],
      ["2026-10-15", "AFTER_LUNCH", 162],
      ["2026-10-15", "AFTER_DINNER", 138],

      ["2026-10-16", "MORNING_FASTING", 180],
      ["2026-10-20", "AFTER_BREAKFAST", 155],
      ["2026-10-25", "AFTER_LUNCH", 170],

      ["2026-11-01", "MORNING_FASTING", 115],
      ["2026-11-01", "AFTER_BREAKFAST", 148],
      ["2026-11-01", "AFTER_LUNCH", 165],
      ["2026-11-01", "AFTER_DINNER", 142],
    ];

    // 3. Insert readings
    for (const [date, slot, value] of readings) {
      await client.query(
        `
        INSERT INTO readings
        (user_id, reading_date, slot, value)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (user_id, reading_date, slot)
        DO NOTHING
        `,
        [userId, date, slot, value],
      );
    }

    await client.query("COMMIT");

    console.log("Database seeded successfully!");
    console.log("Email:", email);
    console.log("Password:", password);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    client.release();
  }
};

seedDatabase()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
