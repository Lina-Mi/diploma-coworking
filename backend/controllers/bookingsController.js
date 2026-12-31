/* eslint-disable no-undef */
const Booking = require("../models/Booking");
const Zone = require("../models/Zone");
const User = require("../models/User");

async function getBookings() {
  return Booking.find()
    .populate("userId", "login email")
    .populate("zoneId", "name type")
    .sort({ date: 1 });
}

async function getMyBookings(userId) {
  return Booking.find({ userId })
    .populate("zoneId", "name type")
    .sort({ date: 1 });
}

async function addBooking(userId, zoneId, date, startTime, endTime) {
  const zone = await Zone.findById(zoneId);
  if (!zone) {
    const error = new Error("Зона не найдена");
    error.status = 404;
    throw error;
  }

  const user = await User.findById(userId);
  if (!user) {
    const error = new Error("Пользователь не найден");
    error.status = 404;
    throw error;
  }

  const conflict = await Booking.findOne({
    zoneId,
    date,
    status: "active",
    startTime: { $lt: endTime },
    endTime: { $gt: startTime },
  });

  if (conflict) {
    const error = new Error("Это время уже занято");
    error.status = 409;
    throw error;
  }

  return Booking.create({
    userId,
    userLogin: user.login,
    zoneId,
    zoneName: zone.name,
    date,
    startTime,
    endTime,
  });
}

async function editBookingStatus(id, status) {
  return Booking.findByIdAndUpdate(id, { status }, { returnDocument: "after" });
}

function deleteBooking(id) {
  return Booking.deleteOne({ _id: id });
}

module.exports = {
  getBookings,
  getMyBookings,
  addBooking,
  editBookingStatus,
  deleteBooking,
};
