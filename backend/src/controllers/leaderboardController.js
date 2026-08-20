const Attempt = require("../models/Attempt");

const getLeaderboard = async (req, res) => {
  try {
    const { quizId } = req.params;

    const leaderboard = await Attempt.find({
      quiz: quizId,
      submittedAt: { $ne: null },
    })
      .populate("student", "name email username")
      .populate("quiz", "title")
      .sort({ score: -1, percentage: -1, submittedAt: 1 })
      .limit(10);

    const formattedLeaderboard = leaderboard.map((item) => {
      return {
        _id: item._id,
        studentName:
          item.student?.name ||
          item.student?.username ||
          item.student?.email ||
          "Anonymous Student",
        quizTitle: item.quiz?.title || "Quiz",
        score: item.score || 0,
        totalQuestions: item.totalQuestions || 0,
        percentage: item.percentage || 0,
        completedAt: item.submittedAt,
      };
    });

    res.json({
      success: true,
      leaderboard: formattedLeaderboard,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch leaderboard",
      error: error.message,
    });
  }
};

module.exports = {
  getLeaderboard,
};