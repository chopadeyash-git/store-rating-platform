import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import useAuth from "../../hooks/useAuth";
import { register as registerApi } from "../../services/authService";
import { validateForm } from "../../utils/validation";
import { getErrorMessage } from "../../utils/formatters";
import { ROUTES } from "../../utils/constants";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", address: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { errors: validationErrors, hasErrors } = validateForm(form);
    if (hasErrors) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const res = await registerApi(form);
      login(res.data);
      navigate(ROUTES.USER.STORES);
    } catch (err) {
      setServerError(getErrorMessage(err));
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
          <h2 className="text-lg font-semibold text-slate-900 mb-1">Create an account</h2>
          <p className="text-sm text-slate-500 mb-6">Fill in the details below to get started.</p>

          {serverError && (
            <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Input
              id="reg-name"
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma Software Engineer"
              error={errors.name}
              helper="Must be 20–60 characters"
            />
            <Input
              id="reg-email"
              label="Email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              error={errors.email}
            />
            <Input
              id="reg-password"
              label="Password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              error={errors.password}
              helper="8–16 chars, 1 uppercase, 1 special character"
            />
            <Input
              id="reg-address"
              label="Address"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="e.g. Koregaon Park, Pune, Maharashtra"
              error={errors.address}
            />
            <Button
              type="submit"
              loading={loading}
              className="w-full"
              id="register-submit"
            >
              {loading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-5">
            Already have an account?{" "}
            <Link to={ROUTES.LOGIN} className="text-blue-600 hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
