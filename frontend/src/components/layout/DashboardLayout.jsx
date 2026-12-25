import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main
        className="w-full max-w-6xl mx-auto
        px-4 sm:px-6 py-8 flex-1"
      >
        <Outlet />
      </main>

      <footer
        className="text-center text-sm
        text-muted py-6"
      >
        Sweety — Your health, your pace.
      </footer>
    </div>
  );
};

export default DashboardLayout;
