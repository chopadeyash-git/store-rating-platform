import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import useAuth from "./hooks/useAuth";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";
import OwnerLayout from "./layouts/OwnerLayout";

// Auth pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import UserDetail from "./pages/admin/UserDetail";
import CreateUser from "./pages/admin/CreateUser";
import AdminStores from "./pages/admin/Stores";
import StoreDetail from "./pages/admin/StoreDetail";
import CreateStore from "./pages/admin/CreateStore";

// User pages
import UserStores from "./pages/user/Stores";
import Profile from "./pages/user/Profile";

// Owner pages
import OwnerDashboard from "./pages/owner/Dashboard";

// Common
import NotFound from "./pages/NotFound";
import { ROUTES } from "./utils/constants";
import Loading from "./components/Loading";

// Root redirect based on role
const RootRedirect = () => {
  const { isAuthenticated, user, loading } = useAuth();
  if (loading) return <Loading fullPage />;
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;
  if (user?.role === "ADMIN") return <Navigate to={ROUTES.ADMIN.DASHBOARD} replace />;
  if (user?.role === "USER") return <Navigate to={ROUTES.USER.STORES} replace />;
  if (user?.role === "STORE_OWNER") return <Navigate to={ROUTES.OWNER.DASHBOARD} replace />;
  return <Navigate to={ROUTES.LOGIN} replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />

      {/* Admin routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.ADMIN.DASHBOARD} element={<AdminDashboard />} />
        <Route path={ROUTES.ADMIN.USERS} element={<AdminUsers />} />
        <Route path="/admin/users/:id" element={<UserDetail />} />
        <Route path={ROUTES.ADMIN.CREATE_USER} element={<CreateUser />} />
        <Route path={ROUTES.ADMIN.STORES} element={<AdminStores />} />
        <Route path="/admin/stores/:id" element={<StoreDetail />} />
        <Route path={ROUTES.ADMIN.CREATE_STORE} element={<CreateStore />} />
      </Route>

      {/* User routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["USER"]}>
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.USER.STORES} element={<UserStores />} />
        <Route path={ROUTES.USER.PASSWORD} element={<Profile />} />
      </Route>

      {/* Owner routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["STORE_OWNER"]}>
            <OwnerLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.OWNER.DASHBOARD} element={<OwnerDashboard />} />
        <Route path={ROUTES.OWNER.PASSWORD} element={<Profile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
