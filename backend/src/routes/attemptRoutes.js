const express = require("express");

const {
  startQuiz,
  saveAnswers,
  submitAttempt,
  getAttemptResult,
   getMyAttempts,
} = require("../controllers/attemptController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Start quiz
router.post("/start", protect, startQuiz);

// Save answers
router.put("/:id/answers", protect, saveAnswers);

// Submit quiz
router.post("/:id/submit", protect, submitAttempt);

// Get result
router.get("/:id/result", protect, getAttemptResult);

router.get("/my-performance", protect, getMyAttempts);

module.exports = router;