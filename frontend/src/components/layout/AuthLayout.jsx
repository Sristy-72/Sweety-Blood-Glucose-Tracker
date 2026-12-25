import { Droplet } from "lucide-react";

const AuthLayout = ({ title, description, children }) => {
  return (
    <main
      className="min-h-screen bg-background
      flex flex-col items-center justify-center px-4 py-10"
    >
      {/* Branding */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          sweety<span className="text-primary">.</span>
        </h1>

        <p className="text-muted text-sm mt-2">Your health, your pace.</p>
      </div>

      {/* Authentication card */}
      <div
        className="w-full max-w-md bg-surface
        border border-border rounded-2xl p-6 sm:p-8"
      >
        <h2 className="text-2xl font-semibold">{title}</h2>

        <p className="text-muted text-sm mt-2 mb-6">{description}</p>

        {children}
      </div>

      <p className="mt-8 text-sm text-muted text-center">
        Simple tracking. Every day.
      </p>
    </main>
  );
};

export default AuthLayout;
