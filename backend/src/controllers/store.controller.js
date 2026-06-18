const storeService =
  require("../services/store.service");

const createStore = async (
  req,
  res
) => {
  try {
    const store =
      await storeService.createStore(
        req.body
      );

    res.status(201).json({
      success: true,
      message:
        "Store created successfully",
      data: store,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getStores = async (
  req,
  res
) => {
  try {
    const stores =
      await storeService.getStores();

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

const getStoresForUser =
  async (req, res) => {
    try {
      const stores =
        await storeService.getStoresForUser(
          req.user.id
        );

      res.status(200).json({
        success: true,
        data: stores,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

const searchStores = async (
  req,
  res
) => {
  try {
    const {
      keyword = "",
    } = req.query;

    const stores =
      await storeService.searchStores(
        keyword,
        req.user.id
      );

    res.status(200).json({
      success: true,
      data: stores,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        error.message,
    });
  }
};

module.exports = {
  createStore,
  getStores,
  getStoresForUser,
  searchStores,
};