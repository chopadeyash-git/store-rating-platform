const ratingService = require("../services/ratingService");

const submitRating = async (req, res, next) => {
  try {
    const { storeId, rating } = req.body;
    const result = await ratingService.submitRating({ storeId, rating }, req.user.id);
    res.status(201).json({ success: true, rating: result });
  } catch (error) {
    next(error);
  }
};

const updateRating = async (req, res, next) => {
  try {
    const { rating } = req.body;
    const result = await ratingService.updateRating(req.params.id, { rating }, req.user.id);
    res.status(200).json({ success: true, rating: result });
  } catch (error) {
    next(error);
  }
};

const getMyRatings = async (req, res, next) => {
  try {
    const ratings = await ratingService.getMyRatings(req.user.id);
    res.status(200).json({ success: true, ratings });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitRating, updateRating, getMyRatings };
