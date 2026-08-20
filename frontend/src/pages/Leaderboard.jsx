import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

function Leaderboard() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await api.get(
          `/leaderboard/${quizId}`
        );

        setLeaderboard(
          response.data.leaderboard || []
        );
      } catch (error) {
        console.error(
          "Failed to fetch leaderboard:",
          error.response?.data || error.message
        );

        setError(
          error.response?.data?.message ||
            "Failed to load leaderboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [quizId]);

  if (loading) {
    return <p>Loading leaderboard...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Leaderboard</h1>

      {leaderboard.length === 0 ? (
        <p>No leaderboard data available.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Student</th>
              <th>Score</th>
              <th>Percentage</th>
            </tr>
          </thead>

          <tbody>
            {leaderboard.map((entry, index) => (
              <tr key={entry._id || index}>
                <td>{index + 1}</td>

                <td>
                {entry.studentName}
                </td>

                <td>
                  {entry.score} / {entry.totalQuestions}
                </td>

                <td>
                  {entry.percentage}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <br />

      <button onClick={() => navigate("/student")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default Leaderboard;