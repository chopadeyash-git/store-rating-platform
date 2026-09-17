import { useState } from "react";
import { KeyRound } from "lucide-react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { changePassword } from "../../services/authService";
import { getErrorMessage } from "../../utils/formatters";
import { validate } from "../../utils/validation";

const Profile = () => {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    setServerError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fieldErrors = {};

    if (!form.currentPassword) fieldErrors.currentPassword = "Current password is required.";
    const newPwdErr = validate.password(form.newPassword);
    if (newPwdErr) fieldErrors.newPassword = newPwdErr;

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      await changePassword({ currentPassword: form.currentPassword, newPassword: form.newPassword });
      setSuccess("Password changed successfully.");
      setForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md space-y-5 fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Change Password</h2>
        <p className="text-sm text-slate-500 mt-0.5">Update your account password.</p>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-5">
          <KeyRound size={18} className="text-blue-600" />
          <span className="font-medium text-slate-700">Password Settings</span>
        </div>

        {serverError && (
          <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">{serverError}</div>
        )}
        {success && (
          <div className="mb-4 px-3 py-2.5 bg-green-50 border border-green-200 rounded-md text-sm text-green-700">{success}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="current-pwd"
            label="Current Password"
            type="password"
            name="currentPassword"
            value={form.currentPassword}
            onChange={handleChange}
            placeholder="••••••••"
            error={errors.currentPassword}
          />
          <Input
            id="new-pwd"
            label="New Password"
            type="password"
            name="newPassword"
            value={form.newPassword}
            onChange={handleChange}
            placeholder="••••••••"
            error={errors.newPassword}
            helper="8–16 chars, 1 uppercase, 1 special character"
          />
          <Button type="submit" loading={loading} id="change-password-submit">
            {loading ? "Saving..." : "Change Password"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
