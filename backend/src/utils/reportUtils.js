import pool from "../config/db.js";

export const getReportStats = async (userId, startDate, endDate) => {
  const result = await pool.query(
    `
    SELECT
      MAX(value) AS highest,
      MIN(value) AS lowest,
      ROUND(AVG(value), 1) AS average,
      COUNT(*)::INTEGER AS count
    FROM readings
    WHERE user_id = $1
    AND reading_date BETWEEN $2 AND $3
    `,
    [userId, startDate, endDate],
  );

  const stats = result.rows[0];

  return {
    highest: stats.highest,
    lowest: stats.lowest,
    average: stats.average === null ? null : Number(stats.average),
    count: stats.count,
  };
};
export const getDailyTrend = async (userId, startDate, endDate) => {
  const result = await pool.query(
    `
    SELECT
      reading_date::text AS reading_date,
      ROUND(AVG(value), 1) AS average,
      COUNT(*)::INTEGER AS count
    FROM readings
    WHERE user_id = $1
      AND reading_date BETWEEN $2 AND $3
    GROUP BY reading_date
    ORDER BY reading_date ASC
    `,
    [userId, startDate, endDate],
  );

  return result.rows.map((row) => ({
    reading_date: row.reading_date,
    average: Number(row.average),
    count: row.count,
  }));
};
