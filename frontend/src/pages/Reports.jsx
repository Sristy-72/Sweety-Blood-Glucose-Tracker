import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

import {
  getDailyReport,
  getMTDReport,
  getMonthlyReport,
} from "../api/reportApi";
import GlucoseChart from "../components/reports/GlucoseChart";

import {
  prepareDailyChartData,
  preparePeriodChartData,
} from "../utils/chartUtils";

import { getTodayDate, formatDate } from "../utils/dateUtils";

import ReportTabs from "../components/reports/ReportTabs";
import ReportSummary from "../components/reports/ReportSummary";
import DailyBreakdown from "../components/reports/DailyBreakdown";

import Loader from "../components/common/Loader";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";

const reportApis = {
  daily: getDailyReport,
  mtd: getMTDReport,
  monthly: getMonthlyReport,
};

const reportTitles = {
  daily: "Daily summary",
  mtd: "Month-to-date summary",
  monthly: "Previous month summary",
};

const reportDescriptions = {
  daily: "Readings recorded on the selected date.",
  mtd: "Readings from the beginning of the month to the selected date.",
  monthly: "Readings from the entire previous calendar month.",
};

const Reports = () => {
  const [selectedDate, setSelectedDate] = useState(getTodayDate());

  const [reportType, setReportType] = useState("daily");
  const [report, setReport] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let ignore = false;

    const fetchReport = async () => {
      setLoading(true);
      setError("");

      try {
        const fetchFunction = reportApis[reportType];

        const data = await fetchFunction(selectedDate);

        if (!ignore) {
          setReport(data);
        }
      } catch (error) {
        if (!ignore) {
          setReport(null);

          setError(
            error.response?.data?.message ||
              "Unable to load report. Please try again.",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchReport();

    return () => {
      ignore = true;
    };
  }, [selectedDate, reportType, retry]);

  const handleDateChange = (e) => {
    const date = e.target.value;

    if (!date || date > getTodayDate()) {
      return;
    }

    setSelectedDate(date);
  };

  const hasReadings = Number(report?.stats?.count ?? 0) > 0;
  const chartData =
    reportType === "daily"
      ? prepareDailyChartData(report?.readings ?? [])
      : preparePeriodChartData(
          report?.trend ?? [],
          report?.start_date,
          report?.end_date,
        );

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <section>
        <h1 className="text-3xl font-semibold tracking-tight">
          Glucose reports
        </h1>

        <p className="text-muted mt-2">
          Understand your glucose readings over time.
        </p>
      </section>

      {/* Date selector */}
      <section className="space-y-2">
        <label htmlFor="report-date" className="block text-sm font-medium">
          Select reference date
        </label>

        <input
          id="report-date"
          type="date"
          value={selectedDate}
          max={getTodayDate()}
          onChange={handleDateChange}
          className="w-full sm:w-auto bg-surface
            border border-border rounded-lg px-4 py-3"
        />

        <p className="text-sm text-muted">
          Choose a date to generate your report.
        </p>
      </section>

      {/* Report type selector */}
      <ReportTabs activeType={reportType} onChange={setReportType} />

      {/* Report content */}
      {loading ? (
        <Loader message="Generating your report..." />
      ) : error ? (
        <div
          role="alert"
          className="bg-surface border border-border
            rounded-xl p-6"
        >
          <p className="text-danger mb-4">{error}</p>

          <Button
            variant="secondary"
            onClick={() => setRetry((prev) => prev + 1)}
          >
            Try again
          </Button>
        </div>
      ) : (
        report && (
          <div className="space-y-6">
            {/* Report period */}
            <section>
              <h2 className="text-xl font-semibold">
                {reportTitles[reportType]}
              </h2>

              <div
                className="flex items-center
              gap-2 text-muted text-sm mt-2"
              >
                <CalendarDays size={18} className="text-primary shrink-0" />

                <span>
                  {report.start_date === report.end_date
                    ? formatDate(report.start_date)
                    : `${formatDate(report.start_date)}
                    – ${formatDate(report.end_date)}`}
                </span>
              </div>

              <p className="text-sm text-muted mt-2">
                {reportDescriptions[reportType]}
              </p>
            </section>

            {/* Statistics cards */}
            <ReportSummary stats={report.stats} />

            {hasReadings && (
              <GlucoseChart
                data={chartData}
                title={
                  reportType === "daily"
                    ? "Daily glucose trend"
                    : "Daily average glucose"
                }
                description={
                  reportType === "daily"
                    ? "Glucose readings throughout the day"
                    : "Average recorded glucose for each day in this period"
                }
              />
            )}
            {/* Empty state or daily breakdown */}
            {!hasReadings ? (
              <div
                className="bg-surface border
              border-border rounded-xl"
              >
                <EmptyState
                  title="No readings for this period"
                  description="There are no glucose readings recorded during the selected period. Try choosing another date or adding a reading."
                >
                  <Link
                    to={`/readings?date=${report.end_date}&action=add`}
                    className="inline-block bg-primary
                    hover:bg-primary-dark text-white
                    px-5 py-3 rounded-lg font-medium"
                  >
                    Add a reading
                  </Link>
                </EmptyState>
              </div>
            ) : reportType === "daily" ? (
              <DailyBreakdown readings={report.readings ?? []} />
            ) : null}
          </div>
        )
      )}
    </div>
  );
};

export default Reports;
