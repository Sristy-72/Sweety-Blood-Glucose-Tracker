import pool from "../config/db.js";
import { isValidDate } from "../utils/dateUtils.js";

const getReadingsController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { date } = req.query;

    let query = `
      SELECT id,
             reading_date::text AS reading_date,
             slot, value, created_at, updated_at
      FROM readings
      WHERE user_id = $1
    `;

    const values = [userId];

    // Optional date filter
    if (date !== undefined) {
      if (!isValidDate(date)) {
        return res.status(400).json({
          message: "Please enter a valid date.",
        });
      }

      query += ` AND reading_date = $2`;
      values.push(date);
    }

    query += `
      ORDER BY reading_date DESC,
      CASE slot
        WHEN 'MORNING_FASTING' THEN 1
        WHEN 'AFTER_BREAKFAST' THEN 2
        WHEN 'AFTER_LUNCH' THEN 3
        WHEN 'AFTER_DINNER' THEN 4
      END
    `;

    const result = await pool.query(query, values);

    return res.status(200).json({
      message: "Readings fetched successfully.",
      count: result.rows.length,
      readings: result.rows,
    });
  } catch (error) {
    console.error("Get readings error:", error);

    return res.status(500).json({
      message: "Internal server error.",
    });
  }
};

export default getReadingsController;
