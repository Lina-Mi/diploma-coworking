const express = require("express");
const {
  getBookings,
  getMyBookings,
  addBooking,
  editBookingStatus,
  deleteBooking,
} = require("../controllers/bookingsController");
const auth = require("../middlewares/auth");
const admin = require("../middlewares/admin");

const router = express.Router({ mergeParams: true });

router.get("/", auth, admin, async (req, res) => {
  const bookings = await getBookings();
  res.send({ data: bookings });
});

router.get("/my", auth, async (req, res) => {
  const bookings = await getMyBookings(req.user.id);
  res.send({ data: bookings });
});

router.post("/", auth, async (req, res) => {
  const booking = await addBooking(
    req.user.id,
    req.body.zoneId,
    req.body.date,
    req.body.startTime,
    req.body.endTime,
  );
  res.send({ data: booking });
});

router.patch("/:id/status", auth, admin, async (req, res) => {
  const booking = await editBookingStatus(req.params.id, req.body.status);
  res.send({ data: booking });
});

router.delete("/:id", auth, async (req, res) => {
  await deleteBooking(req.params.id);
  res.send({ error: null });
});

module.exports = router;
