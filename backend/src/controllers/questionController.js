const Question = require("../models/Question");
const Quiz = require("../models/Quiz");

// Add Question
const createQuestion = async (req, res) => {
  try {
    const {
      quiz,
      questionText,
      options,
      correctAnswer,
    } = req.body;

    if (
      !quiz ||
      !questionText ||
      !options ||
      !correctAnswer
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (options.length !== 4) {
      return res.status(400).json({
        message: "Exactly 4 options are required",
      });
    }

    const quizExists = await Quiz.findById(quiz);

    if (!quizExists) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    if (!options.includes(correctAnswer)) {
      return res.status(400).json({
        message: "Correct answer must be one of the options",
      });
    }

    const question = await Question.create({
      quiz,
      questionText,
      options,
      correctAnswer,
    });

    res.status(201).json({
      message: "Question created successfully",
      question,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create question",
      error: error.message,
    });
  }
};

// Get Questions of a Quiz
const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find({
      quiz: req.params.quizId,
    }).sort({ createdAt: 1 });

    res.json({
      questions,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch questions",
      error: error.message,
    });
  }
};

// Update Question
const updateQuestion = async (req, res) => {
  try {
    const {
      questionText,
      options,
      correctAnswer,
    } = req.body;

    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        message: "Question not found",
      });
    }

    if (options && options.length !== 4) {
      return res.status(400).json({
        message: "Exactly 4 options are required",
      });
    }

    if (
      correctAnswer &&
      options &&
      !options.includes(correctAnswer)
    ) {
      return res.status(400).json({
        message: "Correct answer must be one of the options",
      });
    }

    question.questionText =
      questionText ?? question.questionText;

    question.options =
      options ?? question.options;

    question.correctAnswer =
      correctAnswer ?? question.correctAnswer;

    await question.save();

    res.json({
      message: "Question updated successfully",
      question,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update question",
      error: error.message,
    });
  }
};

// Delete Question
const deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        message: "Question not found",
      });
    }

    await Question.findByIdAndDelete(req.params.id);

    res.json({
      message: "Question deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete question",
      error: error.message,
    });
  }
};

module.exports = {
  createQuestion,
  getQuestions,
  updateQuestion,
  deleteQuestion,
};