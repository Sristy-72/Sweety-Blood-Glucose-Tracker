import pool from "../config/db.js";
import { READING_SLOTS } from "../utils/readingSlots.js";

const addReadingController = async (req, res) => {
  try {
    const userId = req.user.id;

    const { reading_date, slot, value } = req.body;

    // Fetch existing readings for the selected date
    const existingReadings = await pool.query(
      `SELECT slot
       FROM readings
       WHERE user_id = $1
       AND reading_date = $2`,
      [userId, reading_date],
    );

    // Check maximum daily readings
    if (existingReadings.rows.length >= 4) {
      return res.status(409).json({
        message: "You can add only 4 readings per day.",
      });
    }

    // Check duplicate slot
    const duplicateSlot = existingReadings.rows.some(
      (reading) => reading.slot === slot,
    );

    if (duplicateSlot) {
      return res.status(409).json({
        message: `You already have an ${READING_SLOTS[slot]} reading for this date.`,
      });
    }

    // Insert new reading
    const result = await pool.query(
      `INSERT INTO readings
       (user_id, reading_date, slot, value)
       VALUES ($1, $2, $3, $4)
       RETURNING id, user_id,
                 reading_date::text AS reading_date,
                 slot, value, created_at, updated_at`,
      [userId, reading_date, slot, value],
    );

    return res.status(201).json({
      message: "Reading added successfully.",
      reading: result.rows[0],
    });
  } catch (error) {
    // Handle concurrent duplicate requests
    if (error.code === "23505") {
      return res.status(409).json({
        message: `You already have an ${READING_SLOTS[req.body.slot]} reading for this date.`,
      });
    }

    console.error("Add reading error:", error);

    return res.status(500).json({
      message: "Internal server error.",
    });
  }
};

export default addReadingController;
