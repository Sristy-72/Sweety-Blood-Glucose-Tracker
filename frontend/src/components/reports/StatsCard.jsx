const StatsCard = ({ title, value, unit, icon: Icon }) => {
  return (
    <div
      className="bg-surface border border-border
      rounded-xl p-5 sm:p-6"
    >
      <div
        className="flex items-center
        justify-between gap-2 mb-4"
      >
        <p className="text-sm font-medium text-muted">{title}</p>

        {Icon && (
          <div
            className="bg-primary-light
            p-2 rounded-lg"
          >
            <Icon size={18} className="text-primary" />
          </div>
        )}
      </div>

      <p
        className="text-3xl font-semibold
        tracking-tight tabular-nums"
      >
        {value ?? "—"}
      </p>

      <p className="text-sm text-muted mt-2">{unit}</p>
    </div>
  );
};

export default StatsCard;
