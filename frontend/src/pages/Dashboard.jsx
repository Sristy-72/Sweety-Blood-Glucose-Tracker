import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Activity,
  TrendingUp,
  TrendingDown,
  ClipboardList,
  Plus,
  Sunrise,
  Coffee,
  Sun,
  Moon,
} from "lucide-react";
import GlucoseChart from "../components/reports/GlucoseChart";
import { prepareDailyChartData } from "../utils/chartUtils";

import { useAuth } from "../context/AuthContext";
import { getDailyReport } from "../api/reportApi";
import { getTodayDate } from "../utils/dateUtils";
import { READING_SLOTS } from "../utils/constants";

import StatsCard from "../components/reports/StatsCard";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";

const slotIcons = {
  MORNING_FASTING: Sunrise,
  AFTER_BREAKFAST: Coffee,
  AFTER_LUNCH: Sun,
  AFTER_DINNER: Moon,
};

const Dashboard = () => {
  const { user } = useAuth();

  const [selectedDate, setSelectedDate] = useState(getTodayDate());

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
        const data = await getDailyReport(selectedDate);

        if (!ignore) {
          setReport(data);
        }
      } catch (error) {
        if (!ignore) {
          setReport(null);

          setError(
            error.response?.data?.message || "Unable to load your readings.",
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
  }, [selectedDate, retry]);

  const stats = report?.stats;
  const readings = report?.readings ?? [];
  const chartData = prepareDailyChartData(readings);
  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <section>
        <h1
          className="text-3xl sm:text-4xl
          font-semibold tracking-tight"
        >
          Welcome, {user?.name?.split(" ")[0]}.
        </h1>

        <p className="text-muted mt-2">
          Keep track of your health, one reading at a time.
        </p>
      </section>

      {/* Date selector and add reading */}
      <section
        className="flex flex-col sm:flex-row
        sm:items-end sm:justify-between gap-4"
      >
        <div className="space-y-2">
          <label htmlFor="report-date" className="block text-sm font-medium">
            Select date
          </label>

          <input
            id="report-date"
            type="date"
            value={selectedDate}
            max={getTodayDate()}
            onChange={(e) => {
              if (e.target.value) {
                setSelectedDate(e.target.value);
              }
            }}
            className="bg-surface border border-border
              rounded-lg px-4 py-3 w-full sm:w-auto"
          />
        </div>

        <Link
          to={`/readings?date=${selectedDate}&action=add`}
          className="flex items-center justify-center
            gap-2 bg-primary hover:bg-primary-dark
            text-white px-5 py-3 rounded-lg font-medium"
        >
          <Plus size={20} />
          Add reading
        </Link>
      </section>

      {/* Loading state */}
      {loading ? (
        <Loader message="Loading your glucose overview..." />
      ) : error ? (
        <div
          role="alert"
          className="bg-surface
          border border-border rounded-xl p-6"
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
        <>
          {/* Statistics */}
          <section
            className="grid grid-cols-2
            lg:grid-cols-4 gap-3 sm:gap-5"
          >
            <StatsCard
              title="Average glucose"
              value={
                stats?.average != null ? Number(stats.average).toFixed(1) : null
              }
              unit="mg/dL"
              icon={Activity}
            />

            <StatsCard
              title="Total readings"
              value={stats?.count ?? 0}
              unit="of 4 daily slots"
              icon={ClipboardList}
            />

            <StatsCard
              title="Highest reading"
              value={stats?.highest}
              unit="mg/dL"
              icon={TrendingUp}
            />

            <StatsCard
              title="Lowest reading"
              value={stats?.lowest}
              unit="mg/dL"
              icon={TrendingDown}
            />
          </section>

          {/* Glucose trend chart */}
          {readings.length > 0 && (
            <GlucoseChart
              data={chartData}
              title="Daily glucose trend"
              description="Glucose readings throughout the day"
            />
          )}

          {/* Daily readings */}
          <section
            className="bg-surface border
            border-border rounded-xl p-5 sm:p-6"
          >
            <div
              className="flex items-center
              justify-between gap-3 mb-5"
            >
              <h2 className="text-xl font-semibold">Daily readings</h2>

              <span className="text-sm text-muted">
                {readings.length} of 4 recorded
              </span>
            </div>

            {readings.length === 0 ? (
              <EmptyState
                title="No readings yet"
                description="You haven't recorded any glucose readings for this date."
              >
                <Link
                  to={`/readings?date=${selectedDate}&action=add`}
                  className="inline-block bg-primary
                    text-white px-5 py-3 rounded-lg"
                >
                  Add your first reading
                </Link>
              </EmptyState>
            ) : (
              <div className="divide-y divide-border">
                {READING_SLOTS.map((slot) => {
                  const reading = readings.find(
                    (item) => item.slot === slot.value,
                  );

                  const Icon = slotIcons[slot.value];

                  return (
                    <div
                      key={slot.value}
                      className="flex items-center
                        justify-between gap-3 py-4"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="bg-primary-light
                          p-3 rounded-lg"
                        >
                          <Icon size={20} className="text-primary" />
                        </div>

                        <span
                          className="text-sm
                          sm:text-base font-medium"
                        >
                          {slot.label}
                        </span>
                      </div>

                      {reading ? (
                        <div className="text-right">
                          <span
                            className="text-xl
                            font-semibold tabular-nums"
                          >
                            {reading.value}
                          </span>

                          <span
                            className="text-xs
                            text-muted ml-1"
                          >
                            mg/dL
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-muted">Not recorded</span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};

export default Dashboard;
