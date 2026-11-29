import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch("http://localhost:8000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
      });

      const data = await response.text();
      setMessage(data);

      if (response.ok) {
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch {
      setMessage("Unable to connect to server");
    }
  };

  return (
    <div className="login-page register-page auth-page">
      <div className="login-card register-card auth-card">
        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

        <h1>Create Account</h1>

        <p className="login-subtitle">
          Register for your VoyageCraft account
        </p>

        <form onSubmit={handleRegister} className="login-form">
          <div className="login-field">
            <label htmlFor="register-username">Username</label>
            <input
              id="register-username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="register-role">Account Role</label>
            <select
              id="register-role"
              className="register-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          <button type="submit" className="login-button">
            Register
          </button>
        </form>

        {message && (
          <div className="login-message" role="alert">
            {message}
          </div>
        )}

        <p className="register-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;