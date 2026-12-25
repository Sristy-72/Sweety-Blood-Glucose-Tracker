import { ClipboardList } from "lucide-react";

const EmptyState = ({
  title = "No readings found",
  description = "Your readings will appear here.",
  children,
}) => {
  return (
    <div
      className="flex flex-col items-center
      justify-center text-center py-12 px-4"
    >
      <div
        className="bg-primary-light rounded-full
        p-4 mb-4"
      >
        <ClipboardList size={28} className="text-primary" />
      </div>

      <h3 className="text-lg font-semibold">{title}</h3>

      <p className="text-muted text-sm mt-2 max-w-sm">{description}</p>

      {children && <div className="mt-5">{children}</div>}
    </div>
  );
};

export default EmptyState;
