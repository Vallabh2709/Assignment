const userService = require("../services/user.service");

const getStores = async (req, res) => {
  try {
    const userId = req.user.id;

    const stores = await userService.getStores(userId);

    res.status(200).json({
      success: true,
      data: stores,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const submitRating = async (req, res) => {
  try {
    const userId = req.user.id;

    const { storeId, rating } = req.body;

    const result =
      await userService.submitRating(
        userId,
        storeId,
        rating
      );

    res.status(200).json({
      success: true,
      message: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getStores,
  submitRating,
};