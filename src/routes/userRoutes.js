const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { authenticate, authorize } = require("../middlewares/authMiddleware");

// Only admin can see all users
router.get(
  "/",
  authenticate,
  authorize("admin"),
  userController.getAllUsers
);

// Any logged-in user can see own profile by ID
router.get("/:id", authenticate, userController.getUserById);

module.exports = router;
