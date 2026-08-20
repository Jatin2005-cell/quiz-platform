const express = require("express");

const {
  getAvailableQuizzes,
  getQuizForAttempt,
} = require("../controllers/studentController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/quizzes", protect, getAvailableQuizzes);

router.get("/quizzes/:id", protect, getQuizForAttempt);

module.exports = router;