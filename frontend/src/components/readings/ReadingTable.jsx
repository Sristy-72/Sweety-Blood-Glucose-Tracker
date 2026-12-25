import { Sunrise, Coffee, Sun, Moon, Pencil, Trash2 } from "lucide-react";

import { READING_SLOTS } from "../../utils/constants";

const slotIcons = {
  MORNING_FASTING: Sunrise,
  AFTER_BREAKFAST: Coffee,
  AFTER_LUNCH: Sun,
  AFTER_DINNER: Moon,
};

const ReadingTable = ({ readings, onEdit, onDelete }) => {
  return (
    <div className="divide-y divide-border">
      {readings.map((reading) => {
        const slot = READING_SLOTS.find((item) => item.value === reading.slot);

        const Icon = slotIcons[reading.slot] || Sun;

        return (
          <div
            key={reading.id}
            className="flex items-center
              gap-3 sm:gap-5 py-5"
          >
            {/* Slot icon */}
            <div
              className="bg-primary-light
              p-3 rounded-lg shrink-0"
            >
              <Icon size={20} className="text-primary" />
            </div>

            {/* Reading details */}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm sm:text-base">
                {slot?.label || reading.slot}
              </p>

              <p
                className="text-xs sm:text-sm
                text-muted mt-1"
              >
                {reading.reading_date}
              </p>
            </div>

            {/* Glucose value */}
            <div className="text-right shrink-0">
              <p className="text-xl font-semibold tabular-nums">
                {reading.value}
              </p>

              <p className="text-xs text-muted">mg/dL</p>
            </div>

            {/* Edit and delete actions */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onEdit(reading)}
                aria-label={`Edit ${slot?.label || reading.slot}`}
                title="Edit reading"
                className="p-2 sm:p-3 rounded-lg
                  text-primary hover:bg-primary-light"
              >
                <Pencil size={18} />
              </button>

              <button
                type="button"
                onClick={() => onDelete(reading)}
                aria-label={`Delete ${slot?.label || reading.slot}`}
                title="Delete reading"
                className="p-2 sm:p-3 rounded-lg
                  text-danger hover:bg-red-50"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReadingTable;
