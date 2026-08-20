import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";


function QuestionManagement() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);

  const [formData, setFormData] = useState({
    questionText: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    correctAnswer: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchQuestions = async () => {
    try {
      const response = await api.get(`/questions/${quizId}`);
      setQuestions(response.data.questions || []);
    } catch (error) {
      console.error(
        "Failed to fetch questions:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [quizId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      await api.post("/questions", {
        quiz: quizId,
        questionText: formData.questionText,
        options: [
          formData.option1,
          formData.option2,
          formData.option3,
          formData.option4,
        ],
        correctAnswer: formData.correctAnswer,
      });

      setMessage("Question added successfully.");

      setFormData({
        questionText: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        correctAnswer: "",
      });

      await fetchQuestions();
    } catch (error) {
      console.error(
        "Failed to create question:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message ||
          "Failed to create question."
      );
    }
  };

  if (loading) {
    return (
      <div className="question-page">
        <div className="question-card loading-card">
          <p>Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="question-page">

      {/* Header */}
      <div className="question-header">
        <div>
          <h1>Manage Questions</h1>
          <p>Add and manage questions for this quiz.</p>
        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/admin/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Add Question */}
      <div className="question-card">

        <div className="card-title">
          <div>
            <h2>Add Question</h2>
            <p>Create a multiple-choice question.</p>
          </div>
        </div>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="question-form"
        >

          <div className="form-group">
            <label>Question</label>

            <textarea
              name="questionText"
              value={formData.questionText}
              onChange={handleChange}
              placeholder="Enter your question"
              rows="4"
              required
            />
          </div>

          <div className="options-grid">

            <div className="form-group">
              <label>Option 1</label>

              <input
                type="text"
                name="option1"
                value={formData.option1}
                onChange={handleChange}
                placeholder="Enter option 1"
                required
              />
            </div>

            <div className="form-group">
              <label>Option 2</label>

              <input
                type="text"
                name="option2"
                value={formData.option2}
                onChange={handleChange}
                placeholder="Enter option 2"
                required
              />
            </div>

            <div className="form-group">
              <label>Option 3</label>

              <input
                type="text"
                name="option3"
                value={formData.option3}
                onChange={handleChange}
                placeholder="Enter option 3"
                required
              />
            </div>

            <div className="form-group">
              <label>Option 4</label>

              <input
                type="text"
                name="option4"
                value={formData.option4}
                onChange={handleChange}
                placeholder="Enter option 4"
                required
              />
            </div>

          </div>

          <div className="form-group">
            <label>Correct Answer</label>

            <select
              name="correctAnswer"
              value={formData.correctAnswer}
              onChange={handleChange}
              required
            >
              <option value="">
                Select correct answer
              </option>

              <option value={formData.option1}>
                {formData.option1 || "Option 1"}
              </option>

              <option value={formData.option2}>
                {formData.option2 || "Option 2"}
              </option>

              <option value={formData.option3}>
                {formData.option3 || "Option 3"}
              </option>

              <option value={formData.option4}>
                {formData.option4 || "Option 4"}
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="primary-btn"
          >
            Add Question
          </button>

        </form>
      </div>

      {/* Questions List */}
      <div className="question-card">

        <div className="questions-title">
          <div>
            <h2>Questions</h2>
            <p>
              {questions.length} question
              {questions.length !== 1 ? "s" : ""} added
            </p>
          </div>
        </div>

        {questions.length === 0 ? (
          <div className="empty-questions">
            <h3>No questions added yet</h3>
            <p>
              Add your first question using the form above.
            </p>
          </div>
        ) : (
          <div className="questions-list">

            {questions.map((question, index) => (
              <div
                className="question-item"
                key={question._id}
              >

                <div className="question-number">
                  {index + 1}
                </div>

                <div className="question-content">

                  <h3>
                    {question.questionText}
                  </h3>

                  <div className="options-list">

                    {question.options.map(
                      (option, optionIndex) => (
                        <div
                          className={
                            option ===
                            question.correctAnswer
                              ? "option correct-option"
                              : "option"
                          }
                          key={optionIndex}
                        >
                          <span className="option-label">
                            {String.fromCharCode(
                              65 + optionIndex
                            )}
                          </span>

                          <span>
                            {option}
                          </span>

                          {option ===
                            question.correctAnswer && (
                            <span className="correct-badge">
                              Correct
                            </span>
                          )}
                        </div>
                      )
                    )}

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default QuestionManagement;