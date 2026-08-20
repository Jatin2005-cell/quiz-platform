const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

// Get available quizzes
const getAvailableQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find()
      .select("title description duration createdAt")
      .sort({ createdAt: -1 });

    res.json({
      quizzes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch available quizzes",
      error: error.message,
    });
  }
};

// Get quiz for attempting
const getQuizForAttempt = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).select(
      "title description duration"
    );

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    const questions = await Question.find({
      quiz: quiz._id,
    })
      .select("questionText options")
      .sort({ createdAt: 1 });

    res.json({
      quiz,
      questions,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch quiz",
      error: error.message,
    });
  }
};

module.exports = {
  getAvailableQuizzes,
  getQuizForAttempt,
};