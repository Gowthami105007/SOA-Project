import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      const data = await response.text();

      if (!response.ok) {
        setMessage(data);
        return;
      }

      localStorage.setItem("token", data);

      const payload = JSON.parse(atob(data.split(".")[1]));
      const role = payload.role;

      if (role === "ADMIN") {
        navigate("/admin-dashboard");
      } else {
        navigate("/user-dashboard");
      }
    } catch (error) {
      setMessage("Unable to connect to server");
    }
  };

  return (
    <div className="login-page auth-page">
      <div className="login-card auth-card">
        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

        <h1>Welcome Back</h1>

        <p className="login-subtitle">
          Login to your VoyageCraft account
        </p>

        <form onSubmit={handleLogin} className="login-form">
          <div className="login-field">
            <label htmlFor="username">Username</label>

            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Login to Account
          </button>
        </form>

        {message && (
          <div className="login-message" role="alert">
            {message}
          </div>
        )}

        <p className="register-text">
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

        <div className="login-footer">
          New Destinations • New Stories • Always
        </div>
      </div>
    </div>
  );
}

export default Login;