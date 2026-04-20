import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null;


  if (!user) return <Navigate to="/login" />;

  if (user.role !== "admin") {
    return <Navigate to="/" />; // redirect to home
  }

  // ✅ Admin only
  return children;
};

export default AdminProtectedRoute;