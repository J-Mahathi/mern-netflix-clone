const express = require("express")
const router = express.Router();
const MovieController = require("../controllers/MovieController.js")

router.get("/trending", MovieController.getTrendingMovie)
router.get("/:id/trailers", MovieController.getMovieTrailers)
router.get("/:id/details", MovieController.getMovieDetails)
router.get("/:id/similar", MovieController.getSimilarMovie)
router.get("/:category", MovieController.getMoviesByCategory)

module.exports = router; 