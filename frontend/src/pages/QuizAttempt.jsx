import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [attemptId, setAttemptId] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Load quiz and start attempt
  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const response = await api.get(
          `/student/quizzes/${id}`
        );

        setQuiz(response.data.quiz);
        setQuestions(response.data.questions);

        const attemptResponse = await api.post(
          "/attempts/start",
          {
            quizId: id,
          }
        );

        setAttemptId(
          attemptResponse.data.attempt._id
        );

        setTimeLeft(
          response.data.quiz.duration * 60
        );
      } catch (error) {
        console.error(
          "Error loading quiz:",
          error.response?.data || error.message
        );
      }
    };

    loadQuiz();
  }, [id]);

  // Select answer
  const selectAnswer = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  // Format timer
  const formatTime = (seconds) => {
    if (seconds === null) {
      return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(
      2,
      "0"
    )}:${String(remainingSeconds).padStart(
      2,
      "0"
    )}`;
  };

  // Submit Quiz
  const handleSubmit = async () => {
    if (submitting || !attemptId) {
      return;
    }

    try {
      setSubmitting(true);

      const formattedAnswers = Object.entries(
        answers
      ).map(([question, selectedAnswer]) => ({
        question,
        selectedAnswer,
      }));

      // Save answers
      await api.put(
        `/attempts/${attemptId}/answers`,
        {
          answers: formattedAnswers,
        }
      );

      // Submit attempt
      await api.post(
        `/attempts/${attemptId}/submit`
      );

      // Go to result
      navigate(`/result/${attemptId}`);
    } catch (error) {
      console.error(
        "Submit error:",
        error.response?.data || error.message
      );

      setSubmitting(false);
    }
  };

  // Countdown timer
  useEffect(() => {
    if (
      timeLeft === null ||
      timeLeft <= 0 ||
      submitting
    ) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, submitting]);

  // Auto submit when timer reaches 0
  useEffect(() => {
    if (
      timeLeft === 0 &&
      attemptId &&
      !submitting
    ) {
      handleSubmit();
    }
  }, [timeLeft, attemptId, submitting]);

  if (!quiz) {
    return <p>Loading quiz...</p>;
  }

  return (
    <div>
      <h1>{quiz.title}</h1>

      <h2>
        Time Left: {formatTime(timeLeft)}
      </h2>

      {questions.map((question, index) => (
        <div key={question._id}>
          <h3>
            {index + 1}. {question.questionText}
          </h3>

          {question.options.map((option) => (
            <label
              key={option}
              style={{
                display: "block",
                marginBottom: "8px",
              }}
            >
              <input
                type="radio"
                name={question._id}
                value={option}
                checked={
                  answers[question._id] ===
                  option
                }
                onChange={() =>
                  selectAnswer(
                    question._id,
                    option
                  )
                }
              />

              {" "}

              {option}
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={handleSubmit}
        disabled={submitting}
      >
        {submitting
          ? "Submitting..."
          : "Submit Quiz"}
      </button>
    </div>
  );
}

export default QuizAttempt;