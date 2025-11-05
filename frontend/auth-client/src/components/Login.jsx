import React, { useState } from "react";
import API from "../api";
import "./Auth.css";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", new URLSearchParams(form));
      localStorage.setItem("token", res.data.access_token);
      setMessage("✅ Login successful!");
      window.location.href = "/";
    } catch (err) {
      setMessage(err.response?.data?.detail || "Invalid credentials.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <form onSubmit={handleSubmit}>
          <input
            name="username"
            placeholder="Email"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>
        <p>
          Don’t have an account? <a href="/register">Register here</a>
        </p>
        <p className="message">{message}</p>
      </div>
    </div>
  );
};

export default Login;
