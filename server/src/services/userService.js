const bcrypt = require("bcrypt");
const prisma = require("../config/database");
const { AppError } = require("../middleware/errorMiddleware");

const ALLOWED_USER_SORT_FIELDS = ["name", "email", "address", "role", "createdAt"];
const ALLOWED_STORE_SORT_FIELDS = ["name", "email", "address", "createdAt"];

// Dashboard
const getDashboardStats = async () => {
  const [totalUsers, totalStores, totalRatings] = await Promise.all([
    prisma.user.count({ where: { role: { not: "ADMIN" } } }),
    prisma.store.count(),
    prisma.rating.count(),
  ]);
  return { totalUsers, totalStores, totalRatings };
};

// Users
const getUsers = async ({ name, email, address, role, sortBy, order, page, limit }) => {
  const where = {};
  if (name) where.name = { contains: name, mode: "insensitive" };
  if (email) where.email = { contains: email, mode: "insensitive" };
  if (address) where.address = { contains: address, mode: "insensitive" };
  if (role && ["ADMIN", "USER", "STORE_OWNER"].includes(role)) where.role = role;

  const orderBy = {};
  if (sortBy && ALLOWED_USER_SORT_FIELDS.includes(sortBy)) {
    orderBy[sortBy] = order === "desc" ? "desc" : "asc";
  } else {
    orderBy.createdAt = "desc";
  }

  const pageNum = Math.max(1, parseInt(page) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
  const skip = (pageNum - 1) * limitNum;

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy,
      skip,
      take: limitNum,
      select: { id: true, name: true, email: true, address: true, role: true, createdAt: true },
    }),
    prisma.user.count({ where }),
  ]);

  return {
    data: users,
    pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) },
  };
};

const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id: parseInt(id) },
    select: {
      id: true, name: true, email: true, address: true, role: true, createdAt: true,
      ratings: {
        include: { store: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!user) throw new AppError("User not found.", 404);
  return user;
};

const createUser = async ({ name, email, password, address, role }) => {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new AppError("A user with this email already exists.", 409);

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, passwordHash, address, role: role || "USER" },
    select: { id: true, name: true, email: true, address: true, role: true, createdAt: true },
  });
  return user;
};

const updateUser = async (id, { name, email, address, role }) => {
  const existing = await prisma.user.findUnique({ where: { id: parseInt(id) } });
  if (!existing) throw new AppError("User not found.", 404);

  // If email is changing, make sure no one else has it
  if (email && email !== existing.email) {
    const conflict = await prisma.user.findUnique({ where: { email } });
    if (conflict) throw new AppError("A user with this email already exists.", 409);
  }

  const user = await prisma.user.update({
    where: { id: parseInt(id) },
    data: {
      ...(name !== undefined && { name }),
      ...(email !== undefined && { email }),
      ...(address !== undefined && { address }),
      ...(role !== undefined && { role }),
    },
    select: { id: true, name: true, email: true, address: true, role: true, createdAt: true },
  });
  return user;
};

const deleteUser = async (id) => {
  const existing = await prisma.user.findUnique({ where: { id: parseInt(id) } });
  if (!existing) throw new AppError("User not found.", 404);
  if (existing.role === "ADMIN") throw new AppError("Cannot delete an admin account.", 403);

  await prisma.user.delete({ where: { id: parseInt(id) } });
};


const getStores = async ({ name, email, address, sortBy, order, page, limit }) => {
  const where = {};
  if (name) where.name = { contains: name, mode: "insensitive" };
  if (email) where.email = { contains: email, mode: "insensitive" };
  if (address) where.address = { contains: address, mode: "insensitive" };

  const orderBy = {};
  if (sortBy && ALLOWED_STORE_SORT_FIELDS.includes(sortBy)) {
    orderBy[sortBy] = order === "desc" ? "desc" : "asc";
  } else {
    orderBy.createdAt = "desc";
  }

  const pageNum = Math.max(1, parseInt(page) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
  const skip = (pageNum - 1) * limitNum;

  const [stores, total] = await Promise.all([
    prisma.store.findMany({
      where,
      orderBy,
      skip,
      take: limitNum,
      include: {
        owner: { select: { id: true, name: true, email: true } },
        ratings: { select: { rating: true } },
      },
    }),
    prisma.store.count({ where }),
  ]);

  const storesWithAvg = stores.map((store) => {
    const avg = store.ratings.length
      ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
      : null;
    const { ratings, ...rest } = store;
    return { ...rest, averageRating: avg ? parseFloat(avg.toFixed(1)) : null, totalRatings: ratings.length };
  });

  return {
    data: storesWithAvg,
    pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) },
  };
};

const getStoreById = async (id) => {
  const store = await prisma.store.findUnique({
    where: { id: parseInt(id) },
    include: {
      owner: { select: { id: true, name: true, email: true } },
      ratings: {
        include: { user: { select: { id: true, name: true, email: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!store) throw new AppError("Store not found.", 404);

  const avg = store.ratings.length
    ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
    : null;

  return { ...store, averageRating: avg ? parseFloat(avg.toFixed(1)) : null };
};

const createStore = async ({ name, email, address, ownerId }) => {
  // Verify owner exists and is STORE_OWNER
  const owner = await prisma.user.findUnique({ where: { id: parseInt(ownerId) } });
  if (!owner) throw new AppError("Store owner not found.", 404);
  if (owner.role !== "STORE_OWNER") throw new AppError("Selected user is not a store owner.", 400);

  const store = await prisma.store.create({
    data: { name, email, address, ownerId: parseInt(ownerId) },
    include: { owner: { select: { id: true, name: true, email: true } } },
  });
  return store;
};

const updateStore = async (id, { name, email, address, ownerId }) => {
  const existing = await prisma.store.findUnique({ where: { id: parseInt(id) } });
  if (!existing) throw new AppError("Store not found.", 404);

  if (ownerId !== undefined) {
    const owner = await prisma.user.findUnique({ where: { id: parseInt(ownerId) } });
    if (!owner) throw new AppError("Store owner not found.", 404);
    if (owner.role !== "STORE_OWNER") throw new AppError("Selected user is not a store owner.", 400);
  }

  const store = await prisma.store.update({
    where: { id: parseInt(id) },
    data: {
      ...(name !== undefined && { name }),
      ...(email !== undefined && { email }),
      ...(address !== undefined && { address }),
      ...(ownerId !== undefined && { ownerId: parseInt(ownerId) }),
    },
    include: { owner: { select: { id: true, name: true, email: true } } },
  });
  return store;
};

const deleteStore = async (id) => {
  const existing = await prisma.store.findUnique({ where: { id: parseInt(id) } });
  if (!existing) throw new AppError("Store not found.", 404);

  await prisma.store.delete({ where: { id: parseInt(id) } });
};


const getStoreOwners = async () => {
  return prisma.user.findMany({
    where: { role: "STORE_OWNER" },
    select: { id: true, name: true, email: true },
    orderBy: { name: "asc" },
  });
};

module.exports = {
  getDashboardStats,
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
