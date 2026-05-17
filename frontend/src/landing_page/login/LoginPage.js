import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.identifier.trim()) errs.identifier = "This field is required.";
    if (!form.password) errs.password = "Password is required.";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    try {
      // Call login API
      // Note: Backend expects "email" field, so we send identifier as email
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/login`,
        {
          email: form.identifier, // Your backend uses "email" field
          password: form.password,
        },
        {
          withCredentials: true, // Important: allows cookies
        },
      );

      console.log("Login response:", response.data);

      if (response.data.success) {
        // Success! Navigate to dashboard
        alert("Login successful!");
        window.location.href = process.env.REACT_APP_DASHBOARD_URL;
      } else {
        // Show error message from backend
        setErrors({ general: response.data.message });
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrors({
        general:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="zd-auth-page">
      <div className="zd-auth-card">
        <div className="zd-auth-logo">
          zerodha<span>.</span>
        </div>
        <h2 className="zd-auth-title">Welcome back</h2>
        <p className="zd-auth-sub">Log in to your account</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Show general error */}
          {errors.general && (
            <div
              className="zd-alert-error"
              style={{
                padding: "12px",
                marginBottom: "16px",
                backgroundColor: "#fee",
                color: "#c33",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            >
              {errors.general}
            </div>
          )}

          <div className="zd-field">
            <label htmlFor="identifier">Email or username</label>
            <input
              type="text"
              id="identifier"
              name="identifier"
              placeholder="Enter email or username"
              autoComplete="username"
              value={form.identifier}
              onChange={handleChange}
              className={errors.identifier ? "zd-invalid" : ""}
              disabled={loading}
            />
            {errors.identifier && (
              <span className="zd-err">{errors.identifier}</span>
            )}
          </div>

          <div className="zd-field">
            <label htmlFor="password">Password</label>
            <div className="zd-pw-wrap">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Your password"
                autoComplete="current-password"
                value={form.password}
                onChange={handleChange}
                className={errors.password ? "zd-invalid" : ""}
                disabled={loading}
              />
              <button
                type="button"
                className="zd-eye-btn"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
            {errors.password && (
              <span className="zd-err">{errors.password}</span>
            )}
          </div>

          <div className="zd-forgot-wrap">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <button type="submit" className="zd-auth-btn" disabled={loading}>
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="zd-auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
