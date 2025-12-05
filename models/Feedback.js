const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    promptItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Item",
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    correctedResponse: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("feedbacks", feedbackSchema);
