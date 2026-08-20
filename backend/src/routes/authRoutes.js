const express = require("express");

const {
  register,
  login,
} = require("../controllers/authController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");


const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Protected route
router.get("/me", protect, (req, res) => {
  res.json({
    message: "You are authenticated",
    user: req.user,
  });
});

router.get("/admin-test", protect, adminOnly, (req, res) => {
  res.json({
    message: "Admin access granted",
  });
});

module.exports = router;