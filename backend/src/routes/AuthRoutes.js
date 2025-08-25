const express = require("express")
const router = express.Router();
const AuthController = require("../controllers/AuthController.js");
const { protectRoute } = require("../middleware/protectRoute.js");

// post req so that the user can send some data with it
router.post("/signup", AuthController.signup)
router.post("/login", AuthController.login)
router.post("/logout", AuthController.logout)
router.get("/authCheck",protectRoute ,AuthController.authCheck)

module.exports = router; 