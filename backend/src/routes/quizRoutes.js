const express = require("express");

const {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
} = require("../controllers/quizController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Admin Quiz CRUD
router.post("/", protect, adminOnly, createQuiz);

router.get("/", protect, adminOnly, getQuizzes);

router.get("/:id", protect, adminOnly, getQuizById);

router.put("/:id", protect, adminOnly, updateQuiz);

router.delete("/:id", protect, adminOnly, deleteQuiz);

module.exports = router;