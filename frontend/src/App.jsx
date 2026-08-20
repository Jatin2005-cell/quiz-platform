import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import StudentDashboard from "./pages/StudentDashboard";
import QuizAttempt from "./pages/QuizAttempt";
import Result from "./pages/Result";
import Performance from "./pages/Performance";
import Leaderboard from "./pages/Leaderboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import QuestionManagement from "./pages/QuestionManagement";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={<StudentDashboard />}
        />

        {/* Public Routes */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Student Dashboard */}
        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute role="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Question Management */}
        <Route
          path="/admin/quiz/:quizId/questions"
          element={
            <ProtectedRoute role="admin">
              <QuestionManagement />
            </ProtectedRoute>
          }
        />

        {/* Quiz Attempt */}
        <Route
          path="/quiz/:id"
          element={
            <ProtectedRoute role="student">
              <QuizAttempt />
            </ProtectedRoute>
          }
        />

        {/* Result */}
        <Route
          path="/result/:id"
          element={
            <ProtectedRoute role="student">
              <Result />
            </ProtectedRoute>
          }
        />

        {/* Performance */}
        <Route
          path="/performance"
          element={
            <ProtectedRoute role="student">
              <Performance />
            </ProtectedRoute>
          }
        />

        {/* Leaderboard */}
        <Route
          path="/leaderboard/:quizId"
          element={
            <ProtectedRoute role="student">
              <Leaderboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;