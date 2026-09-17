const prisma = require("../config/database");
const { AppError } = require("../middleware/errorMiddleware");

const getDashboard = async (req, res, next) => {
  try {
    const ownerId = req.user.id;

    // Find the store owned by this user
    const store = await prisma.store.findFirst({
      where: { ownerId },
      include: {
        ratings: {
          include: {
            user: { select: { id: true, name: true, email: true } },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!store) {
      throw new AppError("No store found for this owner account.", 404);
    }

    const avg = store.ratings.length
      ? store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
      : null;

    const ratingsList = store.ratings.map((r) => ({
      id: r.id,
      userName: r.user.name,
      userEmail: r.user.email,
      rating: r.rating,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
    }));

    res.status(200).json({
      success: true,
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating: avg ? parseFloat(avg.toFixed(1)) : null,
        totalRatings: store.ratings.length,
      },
      ratings: ratingsList,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard };
