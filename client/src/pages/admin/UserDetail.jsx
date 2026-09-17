import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getUserById } from "../../services/adminService";
import Loading from "../../components/Loading";
import RatingStars from "../../components/RatingStars";
import { ROLE_LABELS } from "../../utils/constants";
import { formatDate } from "../../utils/formatters";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getUserById(id)
      .then((res) => setUser(res.data.user))
      .catch(() => setError("User not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <div className="card text-red-600 text-sm">{error}</div>;

  return (
    <div className="space-y-5 fade-in max-w-2xl">
      <Link to="/admin/users" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
        <ArrowLeft size={14} /> Back to Users
      </Link>

      <div className="card space-y-4">
        <h2 className="text-lg font-bold text-slate-900">{user.name}</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-500">Email</p>
            <p className="text-slate-900 font-medium">{user.email}</p>
          </div>
          <div>
            <p className="text-slate-500">Role</p>
            <span className={`badge badge-${user.role.toLowerCase().replace("store_", "")}`}>
              {ROLE_LABELS[user.role]}
            </span>
          </div>
          <div>
            <p className="text-slate-500">Address</p>
            <p className="text-slate-900">{user.address}</p>
          </div>
          <div>
            <p className="text-slate-500">Joined</p>
            <p className="text-slate-900">{formatDate(user.createdAt)}</p>
          </div>
        </div>
      </div>

      {user.ratings && user.ratings.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-slate-900 mb-3">Ratings Submitted</h3>
          <div className="space-y-3">
            {user.ratings.map((r) => (
              <div key={r.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">{r.store?.name}</p>
                  <p className="text-xs text-slate-500">{formatDate(r.createdAt)}</p>
                </div>
                <RatingStars value={r.rating} readonly size={16} />
              </div>
            ))}
          </div>
        </div>
      )}

      {user.ratings && user.ratings.length === 0 && (
        <div className="card text-sm text-slate-500 text-center py-6">No ratings submitted yet.</div>
      )}
    </div>
  );
};

export default UserDetail;
