import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const TalentProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user) return <Navigate to="/login" />;

  if (user.role !== "talent") {
    return <Navigate to="/" />;
  }

  return children;
};

export default TalentProtectedRoute;