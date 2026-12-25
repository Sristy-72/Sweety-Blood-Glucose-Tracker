import { LoaderCircle } from "lucide-react";

const Loader = ({ message = "Loading..." }) => {
  return (
    <div
      role="status"
      className="flex flex-col items-center
        justify-center gap-3 py-16"
    >
      <LoaderCircle size={30} className="animate-spin text-primary" />

      <p className="text-sm text-muted">{message}</p>
    </div>
  );
};

export default Loader;
