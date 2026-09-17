const storeService = require("../services/storeService");

const getStores = async (req, res, next) => {
  try {
    const userId = req.user?.id || null;
    const result = await storeService.getStores(req.query, userId);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

const getStoreById = async (req, res, next) => {
  try {
    const userId = req.user?.id || null;
    const store = await storeService.getStoreById(req.params.id, userId);
    res.status(200).json({ success: true, store });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStores, getStoreById };
