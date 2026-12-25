import pool from "../config/db.js";
import { getReportStats } from "../utils/reportUtils.js";
import { READING_SLOTS } from "../utils/readingSlots.js";

const dailyReportController = async (req, res) => {
  try {
    const userId = req.user.id;
    const date = req.reportDate;

    // Fetch daily statistics
    const stats = await getReportStats(userId, date, date);

    // Fetch individual readings
    const result = await pool.query(
      `
      SELECT
        id,
        reading_date::text AS reading_date,
        slot,
        value
      FROM readings
      WHERE user_id = $1
      AND reading_date = $2
      ORDER BY CASE slot
        WHEN 'MORNING_FASTING' THEN 1
        WHEN 'AFTER_BREAKFAST' THEN 2
        WHEN 'AFTER_LUNCH' THEN 3
        WHEN 'AFTER_DINNER' THEN 4
      END
      `,
      [userId, date],
    );

    const readings = result.rows.map((reading) => ({
      ...reading,
      slot_label: READING_SLOTS[reading.slot],
    }));

    return res.status(200).json({
      message:
        stats.count === 0
          ? "No glucose readings recorded for this date."
          : "Daily report fetched successfully.",
      report_type: "daily",
      start_date: date,
      end_date: date,
      stats,
      readings,
    });
  } catch (error) {
    console.error("Daily report error:", error);

    return res.status(500).json({
      message: "Internal server error.",
    });
  }
};

export default dailyReportController;
