const Feedback = require("../models/Feedback");
const Item = require("../models/Item");

const recordFeedback = async (req, res) => {
  try {
    const promptItemId = req.body.promptItemId;
    const promptItem = await Item.findById(promptItemId);
    if (!promptItem) {
      return res.status(404).json({ error: "Prompt item not found" });
    }
    promptItem.status = "reviewed";
    await promptItem.save();
    const feedback = await Feedback.create(req.body);
    res.status(201).json({ feedback });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  recordFeedback,
};
