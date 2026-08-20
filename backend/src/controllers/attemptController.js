const Attempt = require("../models/Attempt");
const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

// Start Quiz
const startQuiz = async (req, res) => {
  try {
    const { quizId } = req.body;

    if (!quizId) {
      return res.status(400).json({
        message: "Quiz ID is required",
      });
    }

    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    const questions = await Question.find({
      quiz: quizId,
    }).select("_id");

    if (questions.length === 0) {
      return res.status(400).json({
        message: "This quiz has no questions",
      });
    }

    const existingAttempt = await Attempt.findOne({
      student: req.user.id,
      quiz: quizId,
      submittedAt: null,
    });

    if (existingAttempt) {
      return res.json({
        message: "Existing attempt found",
        attempt: existingAttempt,
      });
    }

    const attempt = await Attempt.create({
      student: req.user.id,
      quiz: quizId,
      answers: [],
    });

    res.status(201).json({
      message: "Quiz started successfully",
      attempt,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to start quiz",
      error: error.message,
    });
  }
};

// Save Answers
const saveAnswers = async (req, res) => {
  try {
    const { answers } = req.body;

    const attempt = await Attempt.findOne({
      _id: req.params.id,
      student: req.user.id,
      submittedAt: null,
    });

    if (!attempt) {
      return res.status(404).json({
        message: "Active attempt not found",
      });
    }

    attempt.answers = answers;

    await attempt.save();

    res.json({
      message: "Answers saved successfully",
      attempt,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to save answers",
      error: error.message,
    });
  }
};
const submitAttempt = async (req, res) => {
  try {
    const attempt = await Attempt.findOne({
      _id: req.params.id,
      student: req.user.id,
      submittedAt: null,
    });

    if (!attempt) {
      return res.status(404).json({
        message: "Active attempt not found",
      });
    }

    const questions = await Question.find({
      quiz: attempt.quiz,
    });

    let correctAnswers = 0;

    attempt.answers = attempt.answers.map((answer) => {
      const question = questions.find(
        (q) =>
          q._id.toString() ===
          answer.question.toString()
      );

      if (!question) {
        return answer;
      }

      const isCorrect =
        answer.selectedAnswer ===
        question.correctAnswer;

      if (isCorrect) {
        correctAnswers++;
      }

      return {
        ...answer.toObject(),
        isCorrect,
      };
    });

    const totalQuestions = questions.length;

    const incorrectAnswers =
      totalQuestions - correctAnswers;

    const percentage =
      totalQuestions > 0
        ? (correctAnswers / totalQuestions) * 100
        : 0;

    attempt.score = correctAnswers;
    attempt.totalQuestions = totalQuestions;
    attempt.correctAnswers = correctAnswers;
    attempt.incorrectAnswers = incorrectAnswers;
    attempt.percentage = Number(
      percentage.toFixed(2)
    );
    attempt.submittedAt = new Date();

    await attempt.save();

    res.json({
      message: "Quiz submitted successfully",
      result: {
        attemptId: attempt._id,
        score: attempt.score,
        totalQuestions: attempt.totalQuestions,
        correctAnswers: attempt.correctAnswers,
        incorrectAnswers: attempt.incorrectAnswers,
        percentage: attempt.percentage,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to submit quiz",
      error: error.message,
    });
  }
};
const getAttemptResult = async (req, res) => {
  try {
    const attempt = await Attempt.findOne({
      _id: req.params.id,
      student: req.user.id,
      submittedAt: { $ne: null },
    })
      .populate("quiz", "title duration")
      .populate("answers.question", "questionText options correctAnswer");

    if (!attempt) {
      return res.status(404).json({
        message: "Result not found",
      });
    }

    res.json({
      result: {
        attemptId: attempt._id,
        quiz: attempt.quiz,
        score: attempt.score,
        totalQuestions: attempt.totalQuestions,
        correctAnswers: attempt.correctAnswers,
        incorrectAnswers: attempt.incorrectAnswers,
        percentage: attempt.percentage,
        submittedAt: attempt.submittedAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch result",
      error: error.message,
    });
  }
};
const getMyAttempts = async (req, res) => {
  try {
    const attempts = await Attempt.find({
      student: req.user.id,
      submittedAt: { $ne: null },
    })
      .populate("quiz", "title")
      .select(
        "quiz score totalQuestions correctAnswers incorrectAnswers percentage submittedAt"
      )
      .sort({ submittedAt: -1 });

    res.json({
      attempts,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch performance",
      error: error.message,
    });
  }
};

module.exports = {
  startQuiz,
  saveAnswers,
  submitAttempt,
  getMyAttempts,
  getAttemptResult,
};