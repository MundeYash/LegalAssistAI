import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import "./AuthPages.css";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const location = useLocation();

  const registrationMessage = location.state?.message as string | undefined;

  const registeredEmail = location.state?.email as string | undefined;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    setMessage("");

    if (Object.keys(newErrors).length > 0) return;

    // Temporary frontend demo only.
    // Replace this with your NestJS login API.
    setMessage(
      "Form validated successfully. Backend authentication is not connected yet.",
    );
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to access your legal workspace."
      footerText="Don't have an account?"
      footerLinkText="Create an account"
      footerLink="/signup"
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {registrationMessage && (
          <div className="auth-success-message" role="status">
            {registrationMessage}
          </div>
        )}
        <div className="form-field">
          <label htmlFor="signin-email">Email address</label>
          <input
            id="signin-email"
            type="email"
            placeholder="you@example.com"
            value={email || registeredEmail || ""}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-field">
          <div className="password-label-row">
            <label htmlFor="signin-password">Password</label>
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <div className="password-input-wrapper">
            <input
              id="signin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {errors.password && (
            <span className="field-error">{errors.password}</span>
          )}
        </div>

        <label className="remember-option">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <span>Remember me</span>
        </label>

        {message && (
          <div className="auth-success-message" role="status">
            {message}
          </div>
        )}

        <button type="submit" className="auth-submit-button">
          Sign In <span>→</span>
        </button>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <div className="demo-note">
          <span>ⓘ</span>
          Authentication will be enabled when the backend is connected.
        </div>
      </form>
    </AuthLayout>
  );
}
