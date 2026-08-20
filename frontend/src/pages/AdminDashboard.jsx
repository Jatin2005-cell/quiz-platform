import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");

  const [creating, setCreating] = useState(false);

  const fetchQuizzes = async () => {
    try {
      const response = await api.get("/quizzes");
      setQuizzes(response.data.quizzes || []);
    } catch (error) {
      console.error(
        "Failed to fetch quizzes:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const handleCreateQuiz = async (e) => {
    e.preventDefault();

    if (!title || !duration) {
      alert("Title and duration are required");
      return;
    }

    try {
      setCreating(true);

      await api.post("/quizzes", {
        title,
        description,
        duration: Number(duration),
      });

      setTitle("");
      setDescription("");
      setDuration("");

      await fetchQuizzes();

      alert("Quiz created successfully");
    } catch (error) {
      console.error(
        "Failed to create quiz:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to create quiz"
      );
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this quiz?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/quizzes/${quizId}`);

      await fetchQuizzes();

      alert("Quiz deleted successfully");
    } catch (error) {
      console.error(
        "Failed to delete quiz:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to delete quiz"
      );
    }
  };

  return (
    <div className="admin-page">

      {/* Header */}
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage quizzes and questions</p>
        </div>

        <div className="admin-stat">
          <span>Total Quizzes</span>
          <strong>{quizzes.length}</strong>
        </div>
      </div>

      {/* Create Quiz */}
      <div className="admin-card">
        <h2>Create Quiz</h2>

        <form
          onSubmit={handleCreateQuiz}
          className="quiz-form"
        >
          <div className="form-group">
            <label>Title</label>

            <input
              type="text"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              placeholder="Enter quiz title"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              placeholder="Enter quiz description"
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Duration (minutes)</label>

            <input
              type="number"
              min="1"
              value={duration}
              onChange={(e) =>
                setDuration(e.target.value)
              }
              placeholder="10"
              required
            />
          </div>

          <button
            type="submit"
            className="primary-btn"
            disabled={creating}
          >
            {creating ? "Creating..." : "Create Quiz"}
          </button>
        </form>
      </div>

      {/* Quiz List */}
      <div className="admin-card">
        <div className="section-header">
          <div>
            <h2>Your Quizzes</h2>
            <p>Manage your created quizzes</p>
          </div>

          <span className="quiz-count">
            {quizzes.length} Quiz
            {quizzes.length !== 1 ? "zes" : ""}
          </span>
        </div>

        {loading ? (
          <p className="empty-text">
            Loading quizzes...
          </p>
        ) : quizzes.length === 0 ? (
          <div className="empty-state">
            <h3>No quizzes yet</h3>
            <p>
              Create your first quiz using the form above.
            </p>
          </div>
        ) : (
          <div className="quiz-list">
            {quizzes.map((quiz) => (
              <div
                className="quiz-card"
                key={quiz._id}
              >
                <div className="quiz-info">
                  <h3>{quiz.title}</h3>

                  <p>
                    {quiz.description ||
                      "No description provided"}
                  </p>

                  <span className="duration">
                    Duration: {quiz.duration} minutes
                  </span>
                </div>

                <div className="quiz-actions">
                  <button
                    className="manage-btn"
                    onClick={() =>
                      navigate(
                        `/admin/quiz/${quiz._id}/questions`
                      )
                    }
                  >
                    Manage Questions
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDeleteQuiz(quiz._id)
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default AdminDashboard;