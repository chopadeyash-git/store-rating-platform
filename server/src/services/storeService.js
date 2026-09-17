const prisma = require("../config/database");
const { AppError } = require("../middleware/errorMiddleware");

const getStores = async ({ search, page, limit }, userId) => {
  const where = {};
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { address: { contains: search, mode: "insensitive" } },
    ];
  }

  const pageNum = Math.max(1, parseInt(page) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
  const skip = (pageNum - 1) * limitNum;

  const [stores, total] = await Promise.all([
    prisma.store.findMany({
      where,
      skip,
      take: limitNum,
      orderBy: { name: "asc" },
      include: {
        ratings: { select: { userId: true, rating: true } },
      },
    }),
    prisma.store.count({ where }),
  ]);

  const result = stores.map((store) => {
    const avg = store.ratings.length
      ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
      : null;
    const myRating = userId
      ? (store.ratings.find((r) => r.userId === userId)?.rating ?? null)
      : null;
    const { ratings, ...rest } = store;
    return {
      ...rest,
      averageRating: avg ? parseFloat(avg.toFixed(1)) : null,
      myRating,
      totalRatings: ratings.length,
    };
  });

  return {
    data: result,
    pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) },
  };
};

const getStoreById = async (id, userId) => {
  const store = await prisma.store.findUnique({
    where: { id: parseInt(id) },
    include: {
      ratings: { select: { userId: true, rating: true } },
      owner: { select: { id: true, name: true } },
    },
  });
  if (!store) throw new AppError("Store not found.", 404);

  const avg = store.ratings.length
    ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
    : null;
  const myRating = userId
    ? (store.ratings.find((r) => r.userId === userId)?.rating ?? null)
    : null;

  const { ratings, ...rest } = store;
  return {
    ...rest,
    averageRating: avg ? parseFloat(avg.toFixed(1)) : null,
    myRating,
    totalRatings: ratings.length,
  };
};

module.exports = { getStores, getStoreById };
