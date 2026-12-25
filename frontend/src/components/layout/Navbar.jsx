import { NavLink, useNavigate } from "react-router-dom";
import {
  Droplet,
  LayoutDashboard,
  ClipboardList,
  ChartNoAxesCombined,
  LogOut,
} from "lucide-react";

import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    {
      name: "Overview",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Readings",
      path: "/readings",
      icon: ClipboardList,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: ChartNoAxesCombined,
    },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error("Unable to log out. Please try again.");
    }
  };

  return (
    <header className="bg-surface border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2">
            <Droplet size={26} className="text-primary" />

            <span className="text-2xl font-bold tracking-tight">
              sweety<span className="text-primary">.</span>
            </span>
          </NavLink>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map(({ name, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2
                  rounded-lg text-sm font-medium
                  transition-colors ${
                    isActive
                      ? "bg-primary-light text-primary-dark"
                      : "text-muted hover:bg-background"
                  }`
                }
              >
                <Icon size={18} />
                {name}
              </NavLink>
            ))}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-muted
              hover:text-danger px-3 py-2 rounded-lg"
          >
            <LogOut size={18} />
            <span className="text-sm">Logout</span>
          </button>
        </div>

        {/* Mobile navigation */}
        <div className="flex md:hidden gap-2 pb-3">
          {navItems.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `flex flex-1 items-center justify-center
                gap-2 py-3 rounded-lg text-xs font-medium ${
                  isActive ? "bg-primary-light text-primary-dark" : "text-muted"
                }`
              }
            >
              <Icon size={16} />
              {name}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
