const Zone = require("../models/Zone");

async function addZone(zone) {
  const newZone = await Zone.create(zone);
  return newZone;
}

async function editZone(id, zone) {
  const newZone = await Zone.findByIdAndUpdate(id, zone, {
    returnDocument: "after",
  });
  return newZone;
}

function deleteZone(id) {
  return Zone.deleteOne({ _id: id });
}

async function getZones() {
  const zones = await Zone.find();
  return zones;
}

function getZone(id) {
  return Zone.findById(id);
}

module.exports = {
  addZone,
  editZone,
  deleteZone,
  getZones,
  getZone,
};
