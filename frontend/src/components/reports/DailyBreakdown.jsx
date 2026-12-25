import { Sunrise, Coffee, Sun, Moon } from "lucide-react";

import { READING_SLOTS } from "../../utils/constants";

const slotIcons = {
  MORNING_FASTING: Sunrise,
  AFTER_BREAKFAST: Coffee,
  AFTER_LUNCH: Sun,
  AFTER_DINNER: Moon,
};

const DailyBreakdown = ({ readings = [] }) => {
  return (
    <section
      className="bg-surface border
      border-border rounded-xl p-5 sm:p-6"
    >
      <div
        className="flex items-center
        justify-between gap-3 mb-5"
      >
        <h2 className="text-xl font-semibold">Reading breakdown</h2>

        <span className="text-sm text-muted">
          {readings.length} of 4 recorded
        </span>
      </div>

      <div className="divide-y divide-border">
        {READING_SLOTS.map((slot) => {
          const reading = readings.find((item) => item.slot === slot.value);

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

                <span className="font-medium text-sm sm:text-base">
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

                  <span className="text-xs text-muted ml-1">mg/dL</span>
                </div>
              ) : (
                <span className="text-sm text-muted">Not recorded</span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default DailyBreakdown;
