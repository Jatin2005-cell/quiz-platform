const express = require("express");

const {
  createQuestion,
  getQuestions,
  updateQuestion,
  deleteQuestion,
} = require("../controllers/questionController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Create Question
router.post("/", protect, adminOnly, createQuestion);

// Get Questions of a Quiz
router.get("/:quizId", protect, adminOnly, getQuestions);

// Update Question
router.put("/:id", protect, adminOnly, updateQuestion);

// Delete Question
router.delete("/:id", protect, adminOnly, deleteQuestion);

module.exports = router;