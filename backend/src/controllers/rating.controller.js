const ratingService = require("../services/rating.service");

const createRating = async (req, res) => {
  try {
    const result = await ratingService.createRating(
      req.user.id,
      req.body.store_id,
      req.body.rating
    );

    res.status(201).json({
      success: true,
      message: "Rating submitted successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const updateRating = async (req, res) => {
  try {
    const result = await ratingService.updateRating(
      req.user.id,
      req.params.storeId,
      req.body.rating
    );

    res.status(200).json({
      success: true,
      message: "Rating updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createRating,
  updateRating,
};