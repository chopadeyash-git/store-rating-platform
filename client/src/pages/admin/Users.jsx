import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { getUsers, updateUser, deleteUser } from "../../services/adminService";
import DataTable from "../../components/DataTable";
import Pagination from "../../components/Pagination";
import Button from "../../components/Button";
import Input from "../../components/Input";
import Modal from "../../components/Modal";
import { ROLE_LABELS } from "../../utils/constants";
import { formatDate, getErrorMessage } from "../../utils/formatters";

// ── Edit Modal ──────────────────────────────────────────────────────────────
const EditUserModal = ({ user, onClose, onSaved }) => {
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    address: user.address,
    role: user.role,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: null }));
    setServerError("");
  };

  const validate = () => {
    const errs = {};
    if (form.name.trim().length < 20 || form.name.trim().length > 60)
      errs.name = "Name must be 20–60 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address.";
    if (!form.address.trim())
      errs.address = "Address is required.";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await updateUser(user.id, form);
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
      title="Edit User"
      footer={
        <>
          <Button variant="secondary" size="sm" onClick={onClose}>Cancel</Button>
          <Button size="sm" loading={loading} onClick={handleSubmit} id="edit-user-save">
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
        <Input id="eu-name" label="Full Name" name="name" value={form.name}
          onChange={handleChange} error={errors.name} helper="20–60 characters" />
        <Input id="eu-email" label="Email" type="email" name="email" value={form.email}
          onChange={handleChange} error={errors.email} />
        <Input id="eu-address" label="Address" name="address" value={form.address}
          onChange={handleChange} error={errors.address} />
        <div className="flex flex-col gap-1">
          <label htmlFor="eu-role" className="text-sm font-medium text-slate-700">Role</label>
          <select id="eu-role" name="role" value={form.role} onChange={handleChange}
            className="px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-blue-500">
            <option value="USER">Normal User</option>
            <option value="ADMIN">Administrator</option>
            <option value="STORE_OWNER">Store Owner</option>
          </select>
        </div>
      </div>
    </Modal>
  );
};

// ── Delete Confirm Modal ─────────────────────────────────────────────────────
const DeleteUserModal = ({ user, onClose, onDeleted }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteUser(user.id);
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
      title="Delete User"
      footer={
        <>
          <Button variant="secondary" size="sm" onClick={onClose}>Cancel</Button>
          <Button variant="danger" size="sm" loading={loading} onClick={handleDelete} id="confirm-delete-user">
            Delete
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <p className="text-sm text-slate-700">
          Are you sure you want to delete <span className="font-semibold">{user.name}</span>?
          This will also remove all their ratings. This action cannot be undone.
        </p>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    </Modal>
  );
};

// ── Main Page ────────────────────────────────────────────────────────────────
const Users = () => {
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({ name: "", email: "", address: "", role: "" });
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [page, setPage] = useState(1);

  const [editUser, setEditUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = { ...filters, sortBy, order: sortOrder, page, limit: 10 };
      Object.keys(params).forEach((k) => !params[k] && delete params[k]);
      const res = await getUsers(params);
      setData(res.data.data);
      setPagination(res.data.pagination);
    } catch {
      setError("Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, [filters, sortBy, sortOrder, page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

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
    { key: "name", label: "Name", sortable: true },
    { key: "email", label: "Email", sortable: true },
    {
      key: "address", label: "Address", sortable: true,
      render: (row) => <span className="max-w-xs truncate block">{row.address}</span>,
    },
    {
      key: "role", label: "Role", sortable: true,
      render: (row) => (
        <span className={`badge badge-${row.role.toLowerCase().replace("_", "")}`}>
          {ROLE_LABELS[row.role]}
        </span>
      ),
    },
    { key: "createdAt", label: "Joined", render: (row) => formatDate(row.createdAt) },
    {
      key: "actions", label: "",
      render: (row) => (
        <div className="flex items-center gap-2">
          <Link to={`/admin/users/${row.id}`} className="text-blue-600 text-xs hover:underline">
            View
          </Link>
          <button
            onClick={() => setEditUser(row)}
            className="text-slate-500 hover:text-blue-600 transition-colors"
            title="Edit user"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => setDeleteTarget(row)}
            className="text-slate-500 hover:text-red-600 transition-colors"
            title="Delete user"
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
          <h2 className="text-xl font-bold text-slate-900">Users</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {pagination.total} user{pagination.total !== 1 ? "s" : ""} total
          </p>
        </div>
        <Link to="/admin/users/new">
          <Button size="sm"><Plus size={14} /> Add User</Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <input name="name" value={filters.name} onChange={handleFilterChange}
            placeholder="Filter by name"
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:outline-blue-500" />
          <input name="email" value={filters.email} onChange={handleFilterChange}
            placeholder="Filter by email"
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:outline-blue-500" />
          <input name="address" value={filters.address} onChange={handleFilterChange}
            placeholder="Filter by address"
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:outline-blue-500" />
          <select name="role" value={filters.role} onChange={handleFilterChange}
            className="px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:outline-blue-500 bg-white">
            <option value="">All Roles</option>
            <option value="ADMIN">Admin</option>
            <option value="USER">User</option>
            <option value="STORE_OWNER">Store Owner</option>
          </select>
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
        emptyMessage="No users found. Try adjusting your filters."
      />

      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={setPage} />

      {editUser && (
        <EditUserModal
          user={editUser}
          onClose={() => setEditUser(null)}
          onSaved={() => { setEditUser(null); fetchUsers(); }}
        />
      )}

      {deleteTarget && (
        <DeleteUserModal
          user={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onDeleted={() => { setDeleteTarget(null); fetchUsers(); }}
        />
      )}
    </div>
  );
};

export default Users;
