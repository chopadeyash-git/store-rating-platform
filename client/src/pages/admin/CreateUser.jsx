import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { createUser } from "../../services/adminService";
import { validateForm } from "../../utils/validation";
import { getErrorMessage } from "../../utils/formatters";

const CreateUser = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", address: "", role: "USER" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    setServerError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { errors: ve, hasErrors } = validateForm({
      name: form.name,
      email: form.email,
      password: form.password,
      address: form.address,
    });
    if (hasErrors) {
      setErrors(ve);
      return;
    }
    setLoading(true);
    try {
      await createUser(form);
      setSuccess("User created successfully!");
      setTimeout(() => navigate("/admin/users"), 1500);
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg space-y-5 fade-in">
      <Link to="/admin/users" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
        <ArrowLeft size={14} /> Back to Users
      </Link>

      <div>
        <h2 className="text-xl font-bold text-slate-900">Add New User</h2>
        <p className="text-sm text-slate-500 mt-0.5">Create a new user account on the platform.</p>
      </div>

      <div className="card">
        {serverError && (
          <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
            {serverError}
          </div>
        )}
        {success && (
          <div className="mb-4 px-3 py-2.5 bg-green-50 border border-green-200 rounded-md text-sm text-green-700">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="cu-name"
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Rahul Sharma Software Engineer"
            error={errors.name}
            helper="20–60 characters"
          />
          <Input
            id="cu-email"
            label="Email Address"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="user@example.com"
            error={errors.email}
          />
          <Input
            id="cu-password"
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            error={errors.password}
            helper="8–16 chars, 1 uppercase, 1 special"
          />
          <Input
            id="cu-address"
            label="Address"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="e.g. Pune, Maharashtra, India"
            error={errors.address}
          />

          <div className="flex flex-col gap-1">
            <label htmlFor="cu-role" className="text-sm font-medium text-slate-700">Role</label>
            <select
              id="cu-role"
              name="role"
              value={form.role}
              onChange={handleChange}
              className="px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-blue-500"
            >
              <option value="USER">Normal User</option>
              <option value="ADMIN">Administrator</option>
              <option value="STORE_OWNER">Store Owner</option>
            </select>
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={loading} id="create-user-submit">
              {loading ? "Creating..." : "Create User"}
            </Button>
            <Button variant="secondary" onClick={() => navigate("/admin/users")} type="button">
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateUser;
