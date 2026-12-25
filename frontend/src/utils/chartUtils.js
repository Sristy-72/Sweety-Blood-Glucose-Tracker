const dailySlots = [
  {
    slot: "MORNING_FASTING",
    label: "Fasting",
  },
  {
    slot: "AFTER_BREAKFAST",
    label: "Breakfast",
  },
  {
    slot: "AFTER_LUNCH",
    label: "Lunch",
  },
  {
    slot: "AFTER_DINNER",
    label: "Dinner",
  },
];

// Prepare daily glucose chart
export const prepareDailyChartData = (readings = []) => {
  return dailySlots.map(({ slot, label }) => {
    const reading = readings.find((item) => item.slot === slot);

    return {
      name: label,
      glucose: reading ? Number(reading.value) : null,
    };
  });
};

// Prepare MTD and monthly glucose charts
export const preparePeriodChartData = (trend = [], startDate, endDate) => {
  if (!startDate || !endDate) return [];

  const trendMap = new Map(
    trend.map((item) => [
      item.reading_date,
      item.average != null ? Number(item.average) : null,
    ]),
  );

  const data = [];

  const current = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);

  while (current <= end) {
    const date = current.toISOString().slice(0, 10);

    data.push({
      name: new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
      }).format(current),

      glucose: trendMap.get(date) ?? null,
    });

    current.setUTCDate(current.getUTCDate() + 1);
  }

  return data;
};
