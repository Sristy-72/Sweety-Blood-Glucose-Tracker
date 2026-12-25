import {
  Activity,
  TrendingUp,
  TrendingDown,
  ClipboardList,
} from "lucide-react";

import StatsCard from "./StatsCard";

const ReportSummary = ({ stats }) => {
  const cards = [
    {
      title: "Average glucose",
      value: stats?.average != null ? Number(stats.average).toFixed(1) : null,
      unit: "mg/dL",
      icon: Activity,
    },
    {
      title: "Total readings",
      value: stats?.count ?? 0,
      unit: "recorded readings",
      icon: ClipboardList,
    },
    {
      title: "Highest reading",
      value: stats?.highest,
      unit: "mg/dL",
      icon: TrendingUp,
    },
    {
      title: "Lowest reading",
      value: stats?.lowest,
      unit: "mg/dL",
      icon: TrendingDown,
    },
  ];

  return (
    <div
      className="grid grid-cols-2
      lg:grid-cols-4 gap-3 sm:gap-5"
    >
      {cards.map((card) => (
        <StatsCard key={card.title} {...card} />
      ))}
    </div>
  );
};

export default ReportSummary;
