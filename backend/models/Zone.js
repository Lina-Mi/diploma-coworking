const mongoose = require("mongoose");

const ZoneSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["desk", "meeting_room"],
    required: true,
  },
  capacity: {
    type: Number,
    required: true,
  },
  maxDuration: {
    type: Number,
    default: 2,
  },
  status: {
    type: String,
    enum: ["available", "blocked"],
    default: "available",
  },
  image: {
    type: String,
    default: "",
  },
});

const Zone = mongoose.model("Zone", ZoneSchema);

module.exports = Zone;
