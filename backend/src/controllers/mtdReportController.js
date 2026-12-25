import { getReportStats, getDailyTrend } from "../utils/reportUtils.js";
const mtdReportController = async (req, res) => {
  try {
    const userId = req.user.id;
    const date = req.reportDate;

    const startDate = `${date.slice(0, 7)}-01`;
    const endDate = date;

    const stats = await getReportStats(userId, startDate, endDate);

    const trend = await getDailyTrend(userId, startDate, endDate);
    return res.status(200).json({
      message:
        stats.count === 0
          ? "No glucose readings recorded for this period."
          : "Month-to-date report fetched successfully.",
      report_type: "month-to-date",
      start_date: startDate,
      end_date: endDate,
      stats,
      trend,
    });
  } catch (error) {
    console.error("Month-to-date report error:", error);

    return res.status(500).json({
      message: "Internal server error.",
    });
  }
};

export default mtdReportController;
