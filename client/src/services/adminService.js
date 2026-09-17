import api from "./api";

export const getDashboard = () => api.get("/admin/dashboard");

export const getUsers = (params) => api.get("/admin/users", { params });
export const getUserById = (id) => api.get(`/admin/users/${id}`);
export const createUser = (data) => api.post("/admin/users", data);
export const updateUser = (id, data) => api.put(`/admin/users/${id}`, data);
export const deleteUser = (id) => api.delete(`/admin/users/${id}`);

export const getStores = (params) => api.get("/admin/stores", { params });
export const getStoreById = (id) => api.get(`/admin/stores/${id}`);
export const createStore = (data) => api.post("/admin/stores", data);
export const updateStore = (id, data) => api.put(`/admin/stores/${id}`, data);
export const deleteStore = (id) => api.delete(`/admin/stores/${id}`);

export const getStoreOwners = () => api.get("/admin/store-owners");
