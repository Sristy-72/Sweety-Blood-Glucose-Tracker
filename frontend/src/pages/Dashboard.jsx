import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";
import Button from "../components/common/Button";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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
    <div
      className="min-h-screen flex flex-col
      items-center justify-center gap-4"
    >
      <h1 className="text-3xl font-semibold">Welcome, {user?.name}</h1>

      <p className="text-muted">Your personal glucose tracker</p>

      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
};

export default Dashboard;
