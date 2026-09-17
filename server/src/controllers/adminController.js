const adminService = require("../services/userService");

const getDashboard = async (req, res, next) => {
  try {
    const stats = await adminService.getDashboardStats();
    res.status(200).json({ success: true, ...stats });
  } catch (error) {
    next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const result = await adminService.getUsers(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await adminService.getUserById(req.params.id);
    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { name, email, password, address, role } = req.body;
    const user = await adminService.createUser({ name, email, password, address, role });
    res.status(201).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { name, email, address, role } = req.body;
    const user = await adminService.updateUser(req.params.id, { name, email, address, role });
    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await adminService.deleteUser(req.params.id);
    res.status(200).json({ success: true, message: "User deleted successfully." });
  } catch (error) {
    next(error);
  }
};

const getStores = async (req, res, next) => {
  try {
    const result = await adminService.getStores(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getStoreById = async (req, res, next) => {
  try {
    const store = await adminService.getStoreById(req.params.id);
    res.status(200).json({ success: true, store });
  } catch (error) {
    next(error);
  }
};

const createStore = async (req, res, next) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await adminService.createStore({ name, email, address, ownerId });
    res.status(201).json({ success: true, store });
  } catch (error) {
    next(error);
  }
};

const updateStore = async (req, res, next) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await adminService.updateStore(req.params.id, { name, email, address, ownerId });
    res.status(200).json({ success: true, store });
  } catch (error) {
    next(error);
  }
};

const deleteStore = async (req, res, next) => {
  try {
    await adminService.deleteStore(req.params.id);
    res.status(200).json({ success: true, message: "Store deleted successfully." });
  } catch (error) {
    next(error);
  }
};

const getStoreOwners = async (req, res, next) => {
  try {
    const owners = await adminService.getStoreOwners();
    res.status(200).json({ success: true, owners });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboard,
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getStores,
  getStoreById,
  createStore,
  updateStore,
  deleteStore,
  getStoreOwners,
};
