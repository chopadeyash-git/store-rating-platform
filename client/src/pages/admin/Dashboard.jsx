import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Store, Star } from "lucide-react";
import { getDashboard } from "../../services/adminService";
import Loading from "../../components/Loading";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="card flex items-center gap-4">
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
      <Icon size={22} className="text-white" />
    </div>
    <div>
      <p className="text-2xl font-bold text-slate-900">{value ?? "—"}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard()
      .then((res) => setStats(res.data))
      .catch(() => setError("Failed to load dashboard statistics."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="space-y-6 fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Dashboard</h2>
        <p className="text-sm text-slate-500 mt-0.5">Overview of the platform activity.</p>
      </div>

      {error && (
        <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard icon={Users} label="Total Users" value={stats?.totalUsers} color="bg-blue-600" />
        <StatCard icon={Store} label="Total Stores" value={stats?.totalStores} color="bg-emerald-600" />
        <StatCard icon={Star} label="Total Ratings" value={stats?.totalRatings} color="bg-amber-500" />
      </div>

      <div className="card">
        <h3 className="font-semibold text-slate-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/admin/users/new" className="flex items-center gap-2 px-4 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-sm text-slate-700 font-medium">
            <Users size={16} className="text-blue-600" />
            Add New User
          </Link>
          <Link to="/admin/stores/new" className="flex items-center gap-2 px-4 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-sm text-slate-700 font-medium">
            <Store size={16} className="text-emerald-600" />
            Add New Store
          </Link>
          <Link to="/admin/users" className="flex items-center gap-2 px-4 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-sm text-slate-700 font-medium">
            <Users size={16} className="text-slate-500" />
            View All Users
          </Link>
          <Link to="/admin/stores" className="flex items-center gap-2 px-4 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-sm text-slate-700 font-medium">
            <Store size={16} className="text-slate-500" />
            View All Stores
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
