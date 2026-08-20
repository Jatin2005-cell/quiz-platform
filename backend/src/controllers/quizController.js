const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

// Create Quiz
const createQuiz = async (req, res) => {
  try {
    const { title, description, duration } = req.body;

    if (!title || !duration) {
      return res.status(400).json({
        message: "Title and duration are required",
      });
    }

    const quiz = await Quiz.create({
      title,
      description,
      duration,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Quiz created successfully",
      quiz,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create quiz",
      error: error.message,
    });
  }
};

// Get All Quizzes
const getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json({
      quizzes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch quizzes",
      error: error.message,
    });
  }
};

// Get Single Quiz
const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    const questions = await Question.find({
      quiz: quiz._id,
    });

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

// Update Quiz
const updateQuiz = async (req, res) => {
  try {
    const { title, description, duration } = req.body;

    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    quiz.title = title ?? quiz.title;
    quiz.description = description ?? quiz.description;
    quiz.duration = duration ?? quiz.duration;

    await quiz.save();

    res.json({
      message: "Quiz updated successfully",
      quiz,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update quiz",
      error: error.message,
    });
  }
};

// Delete Quiz
const deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    // Delete all questions belonging to this quiz
    await Question.deleteMany({
      quiz: quiz._id,
    });

    await Quiz.findByIdAndDelete(req.params.id);

    res.json({
      message: "Quiz deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete quiz",
      error: error.message,
    });
  }
};

module.exports = {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
};