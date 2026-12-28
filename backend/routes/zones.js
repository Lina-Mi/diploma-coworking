const express = require("express");
const {
  getZones,
  getZone,
  addZone,
  editZone,
  deleteZone,
} = require("../controllers/zonesController");
const auth = require("../middlewares/auth");
const admin = require("../middlewares/admin");

const router = express.Router({ mergeParams: true });

router.get("/", async (req, res) => {
  const zones = await getZones();
  res.send({ data: zones });
});

router.get("/:id", async (req, res) => {
  const zone = await getZone(req.params.id);
  res.send({ data: zone });
});

router.post("/", auth, admin, async (req, res) => {
  const newZone = await addZone({
    name: req.body.name,
    type: req.body.type,
    capacity: req.body.capacity,
    maxDuration: req.body.maxDuration,
    status: req.body.status,
    image: req.body.image,
  });
  res.send({ data: newZone });
});

router.patch("/:id", auth, admin, async (req, res) => {
  const updatedZone = await editZone(req.params.id, {
    name: req.body.name,
    type: req.body.type,
    capacity: req.body.capacity,
    maxDuration: req.body.maxDuration,
    status: req.body.status,
    image: req.body.image,
  });
  res.send({ data: updatedZone });
});

router.delete("/:id", auth, admin, async (req, res) => {
  await deleteZone(req.params.id);
  res.send({ error: null });
});

module.exports = router;
