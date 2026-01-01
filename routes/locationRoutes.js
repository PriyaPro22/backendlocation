const express = require("express");
const router = express.Router();
const Location = require("../models/Location");

// SAVE LOCATION
router.post("/save-location", async (req, res) => {
  try {
    const location = new Location(req.body);
    await location.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL LOCATIONS (ADMIN)
router.get("/locations", async (req, res) => {
  const locations = await Location.find().sort({ createdAt: -1 });
  res.json(locations);
});

module.exports = router;
