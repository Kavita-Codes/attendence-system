import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roleHome = {
  admin: "/admin",
  teacher: "/teacher",
  student: "/student",
};

const ProtectedRoute = ({ role }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to={roleHome[user.role] || "/login"} replace />;
  return <Outlet />;
};

export default ProtectedRoute;
