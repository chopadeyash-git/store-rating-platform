import { useEffect, useState } from "react";
import { Store, Star, Users } from "lucide-react";
import { getOwnerDashboard } from "../../services/ratingService";
import RatingStars from "../../components/RatingStars";
import Loading from "../../components/Loading";
import { formatDate } from "../../utils/formatters";

const OwnerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getOwnerDashboard()
      .then((res) => setData(res.data))
      .catch((err) => setError(err?.response?.data?.message || "Failed to load dashboard."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="card text-sm text-red-600 text-center py-8">
        <Store size={32} className="mx-auto mb-3 text-slate-300" />
        <p>{error}</p>
      </div>
    );
  }

  const { store, ratings } = data;

  return (
    <div className="space-y-5 fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Store Dashboard</h2>
        <p className="text-sm text-slate-500 mt-0.5">Overview of your store&apos;s ratings.</p>
      </div>

      {/* Store info */}
      <div className="card">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
            <Store size={22} className="text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-900 text-lg">{store.name}</h3>
            <p className="text-sm text-slate-500">{store.email}</p>
            <p className="text-sm text-slate-500">{store.address}</p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
          <div className="card" style={{ boxShadow: "none", border: "1px solid #e2e8f0" }}>
            <p className="text-xs text-slate-500 mb-1">Average Rating</p>
            <div className="flex items-center gap-2">
              <RatingStars value={Math.round(store.averageRating || 0)} readonly size={20} />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {store.averageRating ? `${store.averageRating.toFixed(1)} / 5` : "—"}
            </p>
          </div>
          <div className="card" style={{ boxShadow: "none", border: "1px solid #e2e8f0" }}>
            <p className="text-xs text-slate-500 mb-1">Total Ratings</p>
            <div className="flex items-center gap-2 mt-2">
              <Users size={20} className="text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900 mt-1">{store.totalRatings}</p>
          </div>
        </div>
      </div>

      {/* Ratings list */}
      <div className="card">
        <h3 className="font-semibold text-slate-900 mb-4">Customer Ratings</h3>
        {ratings.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            <Star size={28} className="mx-auto mb-2 text-slate-300" />
            <p className="text-sm">No ratings yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {ratings.map((r) => (
              <div key={r.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-slate-900">{r.userName}</p>
                  <p className="text-xs text-slate-500">{r.userEmail} · {formatDate(r.updatedAt)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <RatingStars value={r.rating} readonly size={16} />
                  <span className="text-sm font-semibold text-slate-700">{r.rating}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;
