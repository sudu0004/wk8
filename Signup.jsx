import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const { signup, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  const handleSubmit = async (event) => {
  event.preventDefault();
    setError("");
    try {
      await signup(name, email, password);
      navigate("/dashboard");
    } catch (err) {
      console.error("Signup error:", err);
      setError(
        err.response?.data?.message ||
        err.message ||
        "Registration failed. Please try again."
      );
    }
  };
  return (
    <main className="auth-page">
      {/* Create the registration form container. */}
      <section className="auth-card">
        <h1>Create Account</h1>
        <p>Sign up to organize your daily tasks.</p>

        {/* Display an error message if registration fails. */}
        {error && <div className="alert error">{error}</div>}
        {/* Create a form for collecting new user information. */}
        <form onSubmit={handleSubmit}>
          {/* Label and input field for the user's full name. */}
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            autoComplete="name"
            required
          />
          {/* Label and input field for the user's email address. */}
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
          {/* Label and input field for creating a new password. */}
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimum 6 characters"
            minLength={6}
            autoComplete="new-password"
            required
          />

          {/* Submit the signup form and display the loading status. */}
          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>
        {/* Provide a link for users who already have an account. */}
        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
};

export default Signup;
