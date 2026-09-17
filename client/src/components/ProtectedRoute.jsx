import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Loading from "../components/Loading";
import { ROUTES } from "../utils/constants";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return <Loading fullPage />;

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect to the appropriate home based on role
    if (user?.role === "ADMIN") return <Navigate to={ROUTES.ADMIN.DASHBOARD} replace />;
    if (user?.role === "USER") return <Navigate to={ROUTES.USER.STORES} replace />;
    if (user?.role === "STORE_OWNER") return <Navigate to={ROUTES.OWNER.DASHBOARD} replace />;
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return children;
};

export default ProtectedRoute;
