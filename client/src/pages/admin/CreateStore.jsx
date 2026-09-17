import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { createStore, getStoreOwners } from "../../services/adminService";
import { validateForm } from "../../utils/validation";
import { getErrorMessage } from "../../utils/formatters";

const CreateStore = () => {
  const [form, setForm] = useState({ name: "", email: "", address: "", ownerId: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [owners, setOwners] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getStoreOwners().then((res) => setOwners(res.data.owners)).catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    setServerError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fieldErrors = {};

    const nameErr = validateForm({ storeName: form.name }).errors.storeName;
    if (nameErr) fieldErrors.name = nameErr;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) fieldErrors.email = "Please enter a valid email.";

    if (!form.address.trim()) fieldErrors.address = "Address is required.";
    if (form.address.length > 400) fieldErrors.address = "Address cannot exceed 400 characters.";

    if (!form.ownerId) fieldErrors.ownerId = "Please select a store owner.";

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      await createStore({ ...form, ownerId: parseInt(form.ownerId) });
      setSuccess("Store created successfully!");
      setTimeout(() => navigate("/admin/stores"), 1500);
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg space-y-5 fade-in">
      <Link to="/admin/stores" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
        <ArrowLeft size={14} /> Back to Stores
      </Link>

      <div>
        <h2 className="text-xl font-bold text-slate-900">Add New Store</h2>
        <p className="text-sm text-slate-500 mt-0.5">Register a new store on the platform.</p>
      </div>

      <div className="card">
        {serverError && (
          <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">{serverError}</div>
        )}
        {success && (
          <div className="mb-4 px-3 py-2.5 bg-green-50 border border-green-200 rounded-md text-sm text-green-700">{success}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="cs-name"
            label="Store Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Pune Coffee House Shivajinagar"
            error={errors.name}
            helper="20–60 characters"
          />
          <Input
            id="cs-email"
            label="Store Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="store@example.com"
            error={errors.email}
          />
          <Input
            id="cs-address"
            label="Store Address"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="e.g. FC Road, Pune, Maharashtra"
            error={errors.address}
          />

          <div className="flex flex-col gap-1">
            <label htmlFor="cs-owner" className="text-sm font-medium text-slate-700">Store Owner</label>
            <select
              id="cs-owner"
              name="ownerId"
              value={form.ownerId}
              onChange={handleChange}
              className={`px-3 py-2 text-sm border rounded-md bg-white focus:outline-blue-500 ${errors.ownerId ? "border-red-400" : "border-slate-300"}`}
            >
              <option value="">Select a store owner</option>
              {owners.map((o) => (
                <option key={o.id} value={o.id}>{o.name} ({o.email})</option>
              ))}
            </select>
            {errors.ownerId && <p className="text-xs text-red-600 mt-0.5">{errors.ownerId}</p>}
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={loading} id="create-store-submit">
              {loading ? "Creating..." : "Create Store"}
            </Button>
            <Button variant="secondary" onClick={() => navigate("/admin/stores")} type="button">Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateStore;
