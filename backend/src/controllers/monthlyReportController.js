import pool from "../config/db.js";
import { getReportStats, getDailyTrend } from "../utils/reportUtils.js";
const monthlyReportController = async (req, res) => {
  try {
    const userId = req.user.id;
    const date = req.reportDate;

    // Calculate previous month date range
    const dateRange = await pool.query(
      `
      SELECT
        (
          DATE_TRUNC('month', $1::date::timestamp)
          - INTERVAL '1 month'
        )::date::text AS start_date,

        (
          DATE_TRUNC('month', $1::date::timestamp)
          - INTERVAL '1 day'
        )::date::text AS end_date
      `,
      [date],
    );

    const { start_date, end_date } = dateRange.rows[0];

    // Fetch report statistics
    const stats = await getReportStats(userId, start_date, end_date);
    const trend = await getDailyTrend(userId, start_date, end_date);

    return res.status(200).json({
      message:
        stats.count === 0
          ? "No glucose readings recorded for the previous month."
          : "Monthly report fetched successfully.",
      report_type: "monthly",
      start_date,
      end_date,
      stats,
      trend,
    });
  } catch (error) {
    console.error("Monthly report error:", error);

    return res.status(500).json({
      message: "Internal server error.",
    });
  }
};

export default monthlyReportController;
