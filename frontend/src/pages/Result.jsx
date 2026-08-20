import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

function Result() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const response = await api.get(`/attempts/${id}/result`);
        setResult(response.data.result);
      } catch (error) {
        console.error(
          "Failed to fetch result:",
          error.response?.data || error.message
        );

        setError(
          error.response?.data?.message ||
            "Failed to load result."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [id]);

  if (loading) {
    return <p>Loading result...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!result) {
    return <p>Result not found.</p>;
  }

  return (
    <div>
      <h1>Quiz Result</h1>

      <h2>{result.quiz?.title}</h2>

      <p>
        Score: {result.score} / {result.totalQuestions}
      </p>

      <p>
        Correct Answers: {result.correctAnswers}
      </p>

      <p>
        Incorrect Answers: {result.incorrectAnswers}
      </p>

      <p>
        Percentage: {result.percentage}%
      </p>

      <button onClick={() => navigate("/student")}>
        Back to Dashboard
      </button>

      <button onClick={() => navigate("/performance")}>
        My Performance
      </button>
    </div>
  );
}

export default Result;