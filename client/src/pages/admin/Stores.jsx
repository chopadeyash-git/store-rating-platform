import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  getStores,
  updateStore,
  deleteStore,
  getStoreOwners,
} from "../../services/adminService";
import DataTable from "../../components/DataTable";
import Pagination from "../../components/Pagination";
import Button from "../../components/Button";
import Input from "../../components/Input";
import Modal from "../../components/Modal";
import RatingStars from "../../components/RatingStars";
import { formatDate, getErrorMessage } from "../../utils/formatters";

// ── Edit Modal ──────────────────────────────────────────────────────────────
const EditStoreModal = ({ store, onClose, onSaved }) => {
  const [form, setForm] = useState({
    name: store.name,
    email: store.email,
    address: store.address,
    ownerId: String(store.owner?.id ?? ""),
  });
  const [owners, setOwners] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getStoreOwners()
      .then((res) => setOwners(res.data.owners))
      .catch(() => {});
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    setServerError("");
  };

  const validate = () => {
    const errs = {};
    if (form.name.trim().length < 20 || form.name.trim().length > 60)
      errs.name = "Store name must be 20–60 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address.";
    if (!form.address.trim())
      errs.address = "Address is required.";
    if (!form.ownerId)
      errs.ownerId = "Please select a store owner.";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await updateStore(store.id, { ...form, ownerId: parseInt(form.ownerId) });
      onSaved();
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Edit Store"
      footer={
        <>
          <Button variant="secondary" size="sm" onClick={onClose}>Cancel</Button>
          <Button size="sm" loading={loading} onClick={handleSubmit} id="edit-store-save">
            Save Changes
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {serverError && (
          <div className="px-3 py-2.5 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
            {serverError}
          </div>
        )}
        <Input id="es-name" label="Store Name" name="name" value={form.name}
          onChange={handleChange} error={errors.name} helper="20–60 characters" />
        <Input id="es-email" label="Email" type="email" name="email" value={form.email}
          onChange={handleChange} error={errors.email} />
        <Input id="es-address" label="Address" name="address" value={form.address}
          onChange={handleChange} error={errors.address} />
        <div className="flex flex-col gap-1">
          <label htmlFor="es-owner" className="text-sm font-medium text-slate-700">Store Owner</label>
          <select id="es-owner" name="ownerId" value={form.ownerId} onChange={handleChange}
            className="px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-blue-500">
            <option value="">Select an owner...</option>
            {owners.map((o) => (
              <option key={o.id} value={String(o.id)}>{o.name} ({o.email})</option>
            ))}
          </select>
          {errors.ownerId && <p className="text-xs text-red-600">{errors.ownerId}</p>}
        </div>
      </div>
    </Modal>
  );
};

// ── Delete Confirm Modal ─────────────────────────────────────────────────────
const DeleteStoreModal = ({ store, onClose, onDeleted }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteStore(store.id);
      onDeleted();
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Delete Store"
      footer={
        <>
          <Button variant="secondary" size="sm" onClick={onClose}>Cancel</Button>
          <Button variant="danger" size="sm" loading={loading} onClick={handleDelete} id="confirm-delete-store">
            Delete
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <p className="text-sm text-slate-700">
          Are you sure you want to delete{" "}
          <span className="font-semibold">{store.name}</span>?
          This will also remove all ratings for this store. This action cannot be undone.
        </p>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    </Modal>
  );
};

// ── Main Page ────────────────────────────────────────────────────────────────
const AdminStores = () => {
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ name: "", email: "", address: "" });
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [page, setPage] = useState(1);

  const [editStore, setEditStore] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchStores = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = { ...filters, sortBy, order: sortOrder, page, limit: 10 };
      Object.keys(params).forEach((k) => !params[k] && delete params[k]);
      const res = await getStores(params);
      setData(res.data.data);
      setPagination(res.data.pagination);
    } catch {
      setError("Failed to load stores.");
    } finally {
      setLoading(false);
    }
  }, [filters, sortBy, sortOrder, page]);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  const handleSort = (field) => {
    if (sortBy === field) setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
    else { setSortBy(field); setSortOrder("asc"); }
    setPage(1);
  };

  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setPage(1);
  };

  const columns = [
    { key: "name", label: "Store Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    {
      key: "address", label: "Address", sortable: true,
      render: (row) => <span className="max-w-xs truncate block">{row.address}</span>,
    },
    { key: "owner", label: "Owner", render: (row) => row.owner?.name || "—" },
    {
      key: "averageRating", label: "Avg Rating",
      render: (row) => (
        <div className="flex items-center gap-2">
          <RatingStars value={Math.round(row.averageRating || 0)} readonly size={14} />
          <span className="text-xs text-slate-600">
            {row.averageRating ? row.averageRating.toFixed(1) : "—"}
          </span>
        </div>
      ),
    },
    { key: "totalRatings", label: "Ratings" },
    {
      key: "actions", label: "",
      render: (row) => (
        <div className="flex items-center gap-2">
          <Link to={`/admin/stores/${row.id}`} className="text-blue-600 text-xs hover:underline">
            View
          </Link>
          <button
            onClick={() => setEditStore(row)}
            className="text-slate-500 hover:text-blue-600 transition-colors"
            title="Edit store"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => setDeleteTarget(row)}
            className="text-slate-500 hover:text-red-600 transition-colors"
            title="Delete store"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Stores</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {pagination.total} store{pagination.total !== 1 ? "s" : ""} total
          </p>
        </div>
        <Link to="/admin/stores/new">
          <Button size="sm"><Plus size={14} /> Add Store</Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="grid grid-cols-3 gap-3">
          {["name", "email", "address"].map((field) => (
            <input key={field} name={field} value={filters[field]}
              onChange={handleFilterChange} placeholder={`Filter by ${field}`}
              className="px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:outline-blue-500" />
          ))}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={data}
        loading={loading}
        error={error}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={handleSort}
        emptyMessage="No stores found. Try adjusting your filters."
      />

      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={setPage} />

      {editStore && (
        <EditStoreModal
          store={editStore}
          onClose={() => setEditStore(null)}
          onSaved={() => { setEditStore(null); fetchStores(); }}
        />
      )}

      {deleteTarget && (
        <DeleteStoreModal
          store={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onDeleted={() => { setDeleteTarget(null); fetchStores(); }}
        />
      )}
    </div>
  );
};

export default AdminStores;
