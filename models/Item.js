const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  promptText: {
    type: String,
    required: true,
  },
  generatedResponse: {
    type: String,
    required: true,
  },
  // NOTE: In this server logic, we don't need to handle the case of items being stuck in 'assigned'. Another background job will take care of it.
  status: {
    type: String,
    required: true,
    enum: ["pending", "reviewed", "assigned"],
  },
  assignedAt: {
    type: Date,
  },
});

module.exports = mongoose.model("items", itemSchema);
