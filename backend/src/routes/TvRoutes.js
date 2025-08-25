const express = require("express")
const router = express.Router();
const TvController = require("../controllers/TvController.js")

router.get("/trending", TvController.getTrendingTv)
router.get("/:id/trailers", TvController.getTvTrailers)
router.get("/:id/details", TvController.getTvDetails)
router.get("/:id/similar", TvController.getSimilarTv)
router.get("/:category", TvController.getTvsByCategory)

module.exports = router; 