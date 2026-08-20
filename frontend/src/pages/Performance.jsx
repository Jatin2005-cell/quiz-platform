import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function Performance() {
  const navigate = useNavigate();

  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        const response = await api.get(
          "/attempts/my-performance"
        );

        setAttempts(response.data.attempts);
      } catch (error) {
        console.error(
          "Failed to fetch performance:",
          error.response?.data || error.message
        );

        setError(
          error.response?.data?.message ||
            "Failed to load performance."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPerformance();
  }, []);

  if (loading) {
    return <p>Loading performance...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>My Performance</h1>

      {attempts.length === 0 ? (
        <p>No completed quizzes yet.</p>
      ) : (
        attempts.map((attempt) => (
          <div key={attempt._id}>
            <h2>{attempt.quiz?.title}</h2>

            <p>
              Score: {attempt.score} / {attempt.totalQuestions}
            </p>

            <p>
              Correct: {attempt.correctAnswers}
            </p>

            <p>
              Incorrect: {attempt.incorrectAnswers}
            </p>

            <p>
              Percentage: {attempt.percentage}%
            </p>

            <p>
              Submitted:{" "}
              {new Date(
                attempt.submittedAt
              ).toLocaleString()}
            </p>

            <hr />
          </div>
        ))
      )}

      <button onClick={() => navigate("/student")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default Performance;