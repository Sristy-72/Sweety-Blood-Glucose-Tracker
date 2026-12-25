import pool from "../config/db.js";
import { READING_SLOTS } from "../utils/readingSlots.js";

const updateReadingController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const { reading_date, slot, value } = req.body;

    // Validate reading ID
    if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
      return res.status(400).json({
        message: "Invalid reading ID.",
      });
    }

    // Check if reading belongs to authenticated user
    const existingReading = await pool.query(
      `SELECT id
       FROM readings
       WHERE id = $1
       AND user_id = $2`,
      [id, userId],
    );

    if (existingReading.rows.length === 0) {
      return res.status(404).json({
        message: "Reading not found.",
      });
    }

    // Fetch other readings for the selected date
    const otherReadings = await pool.query(
      `SELECT slot
       FROM readings
       WHERE user_id = $1
       AND reading_date = $2
       AND id != $3`,
      [userId, reading_date, id],
    );

    // Check maximum readings
    if (otherReadings.rows.length >= 4) {
      return res.status(409).json({
        message: "You can add only 4 readings per day.",
      });
    }

    // Check duplicate slot
    const duplicateSlot = otherReadings.rows.some(
      (reading) => reading.slot === slot,
    );

    if (duplicateSlot) {
      return res.status(409).json({
        message: `You already have an ${READING_SLOTS[slot]} reading for this date.`,
      });
    }

    // Update reading
    const result = await pool.query(
      `UPDATE readings
       SET reading_date = $1,
           slot = $2,
           value = $3,
           updated_at = NOW()
       WHERE id = $4
       AND user_id = $5
       RETURNING id, user_id,
                 reading_date::text AS reading_date,
                 slot, value, created_at, updated_at`,
      [reading_date, slot, value, id, userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Reading not found.",
      });
    }

    return res.status(200).json({
      message: "Reading updated successfully.",
      reading: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        message: `You already have an ${READING_SLOTS[req.body.slot]} reading for this date.`,
      });
    }

    console.error("Update reading error:", error);

    return res.status(500).json({
      message: "Internal server error.",
    });
  }
};

export default updateReadingController;
