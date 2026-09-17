import { useEffect, useState, useCallback } from "react";
import { Store, Star } from "lucide-react";
import { getStores } from "../../services/storeService";
import { submitRating, updateRating, getMyRatings } from "../../services/ratingService";
import SearchBar from "../../components/SearchBar";
import RatingStars from "../../components/RatingStars";
import Pagination from "../../components/Pagination";
import Loading from "../../components/Loading";
import Button from "../../components/Button";
import Modal from "../../components/Modal";
import { getErrorMessage } from "../../utils/formatters";

const StoreCard = ({ store, myRating, onRate }) => {
  const hasRated = myRating !== null && myRating !== undefined;

  return (
    <div className="card fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center">
            <Store size={18} className="text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{store.name}</h3>
            <p className="text-xs text-slate-500">{store.address}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-3 space-y-3">
        {/* Overall rating */}
        <div>
          <p className="text-xs text-slate-500 mb-1">Overall Rating</p>
          <div className="flex items-center gap-2">
            <RatingStars value={Math.round(store.averageRating || 0)} readonly size={16} />
            <span className="text-sm text-slate-700 font-medium">
              {store.averageRating ? `${store.averageRating.toFixed(1)} / 5` : "No ratings yet"}
            </span>
            <span className="text-xs text-slate-400">({store.totalRatings})</span>
          </div>
        </div>

        {/* User's rating */}
        <div>
          <p className="text-xs text-slate-500 mb-1">Your Rating</p>
          {hasRated ? (
            <div className="flex items-center gap-2">
              <RatingStars value={myRating} readonly size={16} />
              <span className="text-sm text-slate-700">{myRating} / 5</span>
            </div>
          ) : (
            <p className="text-xs text-slate-500">You haven't rated this store.</p>
          )}
        </div>

        <Button
          size="sm"
          variant={hasRated ? "secondary" : "primary"}
          onClick={() => onRate(store, myRating)}
          id={`rate-btn-${store.id}`}
        >
          <Star size={13} />
          {hasRated ? "Modify Rating" : "Rate Store"}
        </Button>
      </div>
    </div>
  );
};

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [myRatings, setMyRatings] = useState({});
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // Rating modal
  const [modal, setModal] = useState({ open: false, store: null, currentRating: 0, existingId: null });
  const [selectedRating, setSelectedRating] = useState(0);
  const [ratingLoading, setRatingLoading] = useState(false);
  const [ratingError, setRatingError] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      const res = await getStores(params);
      setStores(res.data.data);
      setPagination(res.data.pagination);

      // Build myRatings map from stores
      const ratingsMap = {};
      res.data.data.forEach((s) => {
        ratingsMap[s.id] = s.myRating;
      });
      setMyRatings(ratingsMap);
    } catch {
      setError("Failed to load stores.");
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  // Also get myRatings to get rating IDs for update
  const [myRatingDetails, setMyRatingDetails] = useState([]);
  const loadMyRatings = useCallback(async () => {
    try {
      const res = await getMyRatings();
      setMyRatingDetails(res.data.ratings);
    } catch {}
  }, []);

  useEffect(() => {
    loadData();
    loadMyRatings();
  }, [loadData, loadMyRatings]);

  const openRateModal = (store, currentRating) => {
    setModal({ open: true, store, currentRating: currentRating || 0 });
    setSelectedRating(currentRating || 0);
    setRatingError("");
  };

  const closeModal = () => {
    setModal({ open: false, store: null, currentRating: 0 });
    setSelectedRating(0);
    setRatingError("");
  };

  const handleSubmitRating = async () => {
    if (!selectedRating) {
      setRatingError("Please select a rating.");
      return;
    }
    setRatingLoading(true);
    setRatingError("");
    try {
      const existingRating = myRatingDetails.find((r) => r.storeId === modal.store.id);

      if (existingRating) {
        await updateRating(existingRating.id, { rating: selectedRating });
      } else {
        await submitRating({ storeId: modal.store.id, rating: selectedRating });
      }

      closeModal();
      loadData();
      loadMyRatings();
    } catch (err) {
      setRatingError(getErrorMessage(err));
    } finally {
      setRatingLoading(false);
    }
  };

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <div className="space-y-5 fade-in">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Stores</h2>
        <p className="text-sm text-slate-500 mt-0.5">Browse and rate stores on the platform.</p>
      </div>

      <SearchBar
        value={search}
        onChange={handleSearch}
        onClear={() => handleSearch("")}
        placeholder="Search by store name or address..."
      />

      {error && (
        <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>
      )}

      {loading ? (
        <Loading />
      ) : stores.length === 0 ? (
        <div className="card text-center py-12 text-slate-500">
          <Store size={32} className="mx-auto mb-3 text-slate-300" />
          <p className="font-medium">No stores found.</p>
          <p className="text-sm mt-1">Try changing your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {stores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              myRating={myRatings[store.id]}
              onRate={openRateModal}
            />
          ))}
        </div>
      )}

      <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={setPage} />

      {/* Rating Modal */}
      <Modal
        isOpen={modal.open}
        onClose={closeModal}
        title={modal.currentRating ? "Modify Your Rating" : "Rate This Store"}
        footer={
          <>
            <Button variant="secondary" onClick={closeModal} size="sm">Cancel</Button>
            <Button onClick={handleSubmitRating} loading={ratingLoading} size="sm" id="submit-rating-btn">
              {modal.currentRating ? "Update Rating" : "Submit Rating"}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <p className="font-medium text-slate-900">{modal.store?.name}</p>
            <p className="text-sm text-slate-500">{modal.store?.address}</p>
          </div>
          <div>
            <p className="text-sm text-slate-700 mb-2">Select your rating:</p>
            <RatingStars value={selectedRating} onChange={setSelectedRating} size={28} />
            {selectedRating > 0 && (
              <p className="text-sm text-slate-600 mt-2">{selectedRating} out of 5 stars</p>
            )}
          </div>
          {ratingError && (
            <p className="text-sm text-red-600">{ratingError}</p>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default UserStores;
