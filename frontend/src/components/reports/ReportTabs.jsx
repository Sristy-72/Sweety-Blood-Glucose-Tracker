import { REPORT_TYPES } from "../../utils/constants";

const ReportTabs = ({ activeType, onChange }) => {
  return (
    <div
      role="group"
      aria-label="Report type"
      className="grid grid-cols-3 gap-1
        bg-primary-light rounded-xl p-1.5"
    >
      {REPORT_TYPES.map((type) => (
        <button
          key={type.value}
          type="button"
          aria-pressed={activeType === type.value}
          onClick={() => onChange(type.value)}
          className={`px-2 sm:px-5 py-3
            rounded-lg text-sm font-medium
            transition-colors
            ${
              activeType === type.value
                ? "bg-white text-primary-dark shadow-sm"
                : "text-muted hover:text-heading"
            }`}
        >
          {type.label}
        </button>
      ))}
    </div>
  );
};

export default ReportTabs;
