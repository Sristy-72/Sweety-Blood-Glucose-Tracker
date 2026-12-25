import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Activity } from "lucide-react";
import EmptyState from "../common/EmptyState";

const GlucoseChart = ({
  data = [],
  title = "Daily glucose trend",
  description = "Glucose readings throughout the day",
}) => {
  const hasData = data.some((item) => item.glucose != null);

  return (
    <section
      className="bg-surface border border-border
      rounded-xl p-5 sm:p-6"
    >
      {/* Chart heading */}
      <div
        className="flex items-start
        justify-between gap-3 mb-6"
      >
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>

          <p className="text-sm text-muted mt-1">{description}</p>
        </div>

        <div
          className="bg-primary-light
          rounded-lg p-3"
        >
          <Activity size={22} className="text-primary" />
        </div>
      </div>

      {!hasData ? (
        <EmptyState
          title="No chart data available"
          description="Record glucose readings to see your trend here."
        />
      ) : (
        <>
          <div className="w-full h-64 sm:h-80" role="img" aria-label={title}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{
                  top: 15,
                  right: 15,
                  left: -15,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  strokeDasharray="4 4"
                  stroke="var(--color-border)"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  tick={{
                    fontSize: 12,
                    fill: "var(--color-muted)",
                  }}
                  axisLine={false}
                  tickLine={false}
                  tickMargin={12}
                />

                <YAxis
                  domain={[0, "auto"]}
                  tick={{
                    fontSize: 12,
                    fill: "var(--color-muted)",
                  }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  formatter={(value) => [`${value} mg/dL`, "Glucose"]}
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    borderRadius: "12px",
                    fontSize: "14px",
                  }}
                />

                <Line
                  type="linear"
                  dataKey="glucose"
                  stroke="var(--color-primary)"
                  strokeWidth={2.5}
                  dot={{
                    r: 5,
                    fill: "var(--color-primary)",
                    stroke: "#FFFFFF",
                    strokeWidth: 2,
                  }}
                  activeDot={{ r: 7 }}
                  connectNulls={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div
            className="flex items-center
            justify-center gap-2 mt-4"
          >
            <span
              className="w-3 h-3
              bg-primary rounded-full"
            />

            <span className="text-sm text-muted">Glucose (mg/dL)</span>
          </div>
        </>
      )}
    </section>
  );
};

export default GlucoseChart;
