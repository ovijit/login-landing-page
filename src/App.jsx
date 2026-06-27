import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter email and password");
      return;
    }

    try {
      const response = await fetch("http://localhost:5001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      setMessage("Login successful");
    } catch (error) {
      setMessage("Backend not connected");
    }
  }

  return (
    <div className="page">
      <div className="left-section">
        <h1>Build Your SaaS Faster</h1>
        <p>
          A clean login landing page for your next startup, dashboard,
          or private app.
        </p>

        <div className="features">
          <p>✅ Modern React design</p>
          <p>✅ Login form UI</p>
          <p>✅ Ready for backend auth later</p>
        </div>
      </div>

      <div className="right-section">
        <form className="login-card" onSubmit={handleLogin}>
          <h2>Login</h2>
          <p className="subtitle">Welcome back. Please login to continue.</p>

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button className="login-btn" type="submit">
            Login
          </button>

          {message && <p className="message">{message}</p>}

          <p className="signup-text">
            Don't have an account? <span>Sign up</span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default App;