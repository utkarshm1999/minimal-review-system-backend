const Item = require("../models/Item");

const getItems = async (req, res) => {
  try {
    const limit = req.query.limit;
    if (!limit) {
      return res.status(400).json({ error: "Limit is required" });
    }
    const items = await Item.find({ status: "pending" }).limit(limit);
    res.json({ items });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getItems,
};
