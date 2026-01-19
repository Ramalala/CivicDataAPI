const express = require("express");
const router = express.Router();
const facilities = require("../data/facilities.json");

/**
 * GET /api/v1/facilities
 * Optional filters: region, category
 */
router.get("/", (req, res) => {
  const { region, category } = req.query;

  let results = facilities;

  if (region) {
    results = results.filter(
      f => f.region.toLowerCase() === region.toLowerCase()
    );
  }

  if (category) {
    results = results.filter(
      f => f.category.toLowerCase() === category.toLowerCase()
    );
  }

  res.json({ data: results });
});

/**
 * GET /api/v1/facilities/:id
 */
router.get("/:id", (req, res) => {
  const facility = facilities.find(f => f.id === req.params.id);

  if (!facility) {
    return res.status(404).json({
      error: "Facility not found"
    });
  }

  res.json(facility);
});

module.exports = router;
