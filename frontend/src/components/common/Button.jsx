import { LoaderCircle } from "lucide-react";

const Button = ({
  children,
  loading = false,
  disabled = false,
  type = "button",
  variant = "primary",
  className = "",
  ...props
}) => {
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark",
    secondary: "bg-white border border-border text-heading hover:bg-background",
    danger: "bg-danger text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      disabled={loading || disabled}
      className={`flex items-center justify-center gap-2
        rounded-lg px-5 py-3 font-medium
        transition-colors disabled:opacity-60
        ${variants[variant]} ${className}`}
      {...props}
    >
      {loading && <LoaderCircle size={18} className="animate-spin" />}

      {children}
    </button>
  );
};

export default Button;
