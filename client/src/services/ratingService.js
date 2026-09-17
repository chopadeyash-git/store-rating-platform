import api from "./api";

export const submitRating = (data) => api.post("/ratings", data);
export const updateRating = (id, data) => api.put(`/ratings/${id}`, data);
export const getMyRatings = () => api.get("/ratings/my");
export const getOwnerDashboard = () => api.get("/owner/dashboard");
