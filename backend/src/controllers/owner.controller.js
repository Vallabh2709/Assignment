const ownerService = require("../services/owner.service");

const getDashboard = async (req, res) => {
  try {
    const dashboard =
      await ownerService.getOwnerDashboard(req.user.id);

    res.status(200).json({
      success: true,
      data: dashboard,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const updatePassword = async (
  req,
  res
) => {
  try {
    const ownerId =
      req.user.id;

    const {
      currentPassword,
      newPassword,
    } = req.body;

    const result =
      await ownerService.updatePassword(
        ownerId,
        currentPassword,
        newPassword
      );

    res.status(200).json({
      success: true,
      message: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
  updatePassword,
};