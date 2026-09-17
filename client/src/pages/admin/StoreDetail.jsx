import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Store } from "lucide-react";
import { getStoreById } from "../../services/adminService";
import Loading from "../../components/Loading";
import RatingStars from "../../components/RatingStars";
import { formatDate } from "../../utils/formatters";

const StoreDetail = () => {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getStoreById(id)
      .then((res) => setStore(res.data.store))
      .catch(() => setError("Store not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <div className="card text-red-600 text-sm">{error}</div>;

  return (
    <div className="space-y-5 fade-in max-w-2xl">
      <Link to="/admin/stores" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
        <ArrowLeft size={14} /> Back to Stores
      </Link>

      {/* Store info card */}
      <div className="card space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
            <Store size={20} className="text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{store.name}</h2>
            <p className="text-sm text-slate-500">{store.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-500">Address</p>
            <p className="text-slate-900">{store.address}</p>
          </div>
          <div>
            <p className="text-slate-500">Owner</p>
            <p className="text-slate-900 font-medium">{store.owner?.name}</p>
            <p className="text-xs text-slate-400">{store.owner?.email}</p>
          </div>
          <div>
            <p className="text-slate-500">Average Rating</p>
            <div className="flex items-center gap-2 mt-1">
              <RatingStars value={Math.round(store.averageRating || 0)} readonly size={16} />
              <span className="text-slate-900 font-medium">
                {store.averageRating ? `${store.averageRating.toFixed(1)} / 5` : "No ratings yet"}
              </span>
            </div>
          </div>
          <div>
            <p className="text-slate-500">Total Ratings</p>
            <p className="text-slate-900 font-medium">{store.ratings?.length ?? 0}</p>
          </div>
          <div>
            <p className="text-slate-500">Created</p>
            <p className="text-slate-900">{formatDate(store.createdAt)}</p>
          </div>
        </div>
      </div>

      {/* Ratings list */}
      {store.ratings && store.ratings.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-slate-900 mb-3">Customer Ratings</h3>
          <div className="space-y-3">
            {store.ratings.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">{r.user?.name}</p>
                  <p className="text-xs text-slate-500">
                    {r.user?.email} · {formatDate(r.createdAt)}
                  </p>
                </div>
                <RatingStars value={r.rating} readonly size={16} />
              </div>
            ))}
          </div>
        </div>
      )}

      {store.ratings && store.ratings.length === 0 && (
        <div className="card text-sm text-slate-500 text-center py-6">
          No ratings submitted for this store yet.
        </div>
      )}
    </div>
  );
};

export default StoreDetail;
