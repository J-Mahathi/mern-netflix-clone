const express = require("express")
const router = express.Router();
const SearchController = require("../controllers/SearchController.js")

// post req so that the user can send some data with it
router.get("/person/:query", SearchController.searchPerson)
router.get("/movie/:query", SearchController.searchMovie)
router.get("/tv/:query", SearchController.searchTv)

router.get("/history", SearchController.getSearchHistory)

router.delete("/history/:id", SearchController.removeItemSearchHistory)

module.exports = router; 