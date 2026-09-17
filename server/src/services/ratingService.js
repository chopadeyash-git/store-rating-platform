const prisma = require("../config/database");
const { AppError } = require("../middleware/errorMiddleware");

const submitRating = async ({ storeId, rating }, userId) => {
  // Check store exists
  const store = await prisma.store.findUnique({ where: { id: parseInt(storeId) } });
  if (!store) throw new AppError("Store not found.", 404);

  // Check duplicate
  const existing = await prisma.rating.findUnique({
    where: { userId_storeId: { userId, storeId: parseInt(storeId) } },
  });
  if (existing) throw new AppError("You have already rated this store. Use the update endpoint to modify your rating.", 400);

  const newRating = await prisma.rating.create({
    data: { userId, storeId: parseInt(storeId), rating: parseInt(rating) },
    include: { store: { select: { id: true, name: true } } },
  });

  return newRating;
};

const updateRating = async (ratingId, { rating }, userId) => {
  const existing = await prisma.rating.findUnique({
    where: { id: parseInt(ratingId) },
  });
  if (!existing) throw new AppError("Rating not found.", 404);

  // Ownership check
  if (existing.userId !== userId) {
    throw new AppError("You are not authorized to modify this rating.", 403);
  }

  const updated = await prisma.rating.update({
    where: { id: parseInt(ratingId) },
    data: { rating: parseInt(rating) },
    include: { store: { select: { id: true, name: true } } },
  });

  return updated;
};

const getMyRatings = async (userId) => {
  const ratings = await prisma.rating.findMany({
    where: { userId },
    include: { store: { select: { id: true, name: true, address: true } } },
    orderBy: { updatedAt: "desc" },
  });
  return ratings;
};

module.exports = { submitRating, updateRating, getMyRatings };
