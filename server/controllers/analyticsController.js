const Order = require('../models/Order');

// @desc    Get top 5 selling items
// @route   GET /api/analytics/top-sellers
// @access  Public
const getTopSellers = async (req, res) => {
  try {
    const topSellers = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.menuItem",
          totalQty: { $sum: "$items.quantity" }
        }
      },
      {
        $lookup: {
          from: "menuitems",
          localField: "_id",
          foreignField: "_id",
          as: "details"
        }
      },
      { $unwind: "$details" },
      {
        $project: {
          name: "$details.name",
          category: "$details.category",
          totalSold: "$totalQty"
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 5 }
    ]);

    res.json(topSellers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTopSellers
};