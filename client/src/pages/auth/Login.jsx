import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import useAuth from "../../hooks/useAuth";
import { login as loginApi } from "../../services/authService";
import { getErrorMessage } from "../../utils/formatters";
import { ROUTES } from "../../utils/constants";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const res = await loginApi(form);
      login(res.data);

      const role = res.data.user.role;
      if (role === "ADMIN") navigate(ROUTES.ADMIN.DASHBOARD);
      else if (role === "USER") navigate(ROUTES.USER.STORES);
      else if (role === "STORE_OWNER") navigate(ROUTES.OWNER.DASHBOARD);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <Star size={16} fill="white" className="text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900">StoreRate</span>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-slate-900 mb-1">Sign in to your account</h2>
          <p className="text-sm text-slate-500 mb-6">Enter your credentials to continue.</p>

          {error && (
            <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              id="login-email"
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <Input
              id="login-password"
              label="Password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              autoComplete="current-password"
            />
            <Button
              type="submit"
              loading={loading}
              className="w-full"
              id="login-submit"
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-5">
            Don&apos;t have an account?{" "}
            <Link to={ROUTES.REGISTER} className="text-blue-600 hover:underline font-medium">
              Register
            </Link>
          </p>
        </div>

        {/* Demo credentials */}
        <div className="mt-4 card text-xs text-slate-500 space-y-1">
          <p className="font-semibold text-slate-700 mb-2">Demo credentials</p>
          <p>Admin: <span className="font-mono">admin@example.com</span> / <span className="font-mono">Admin@1234</span></p>
          <p>User: <span className="font-mono">amit.joshi@example.com</span> / <span className="font-mono">User@12345</span></p>
          <p>Owner: <span className="font-mono">rahul.owner@example.com</span> / <span className="font-mono">Owner@1234</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
