import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const lastLogin = localStorage.getItem("lastLoginDate");
    const today = new Date().toDateString();

    if (lastLogin === today) {
      setStreak(parseInt(localStorage.getItem("streak")) || 0);
    } else {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      if (lastLogin === yesterday.toDateString()) {
        const newStreak = (parseInt(localStorage.getItem("streak")) || 0) + 1;
        localStorage.setItem("streak", newStreak);
        setStreak(newStreak);
      } else {
        localStorage.setItem("streak", 1);
        setStreak(1);
      }

      localStorage.setItem("lastLoginDate", today);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username) {
      localStorage.setItem("username", username);
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-container">
      <h1>Nutrition Tracker</h1>
      <p>Daily Login Streak: 🔥 {streak} days</p>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Start</button>
      </form>
    </div>
  );
}

export default LoginPage;