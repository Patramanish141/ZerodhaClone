import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address.";
    if (form.username.trim().length < 3)
      errs.username = "Username must be at least 3 characters.";
    if (form.password.length < 8)
      errs.password = "Password must be at least 8 characters.";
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
      // Call signup API
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/signup`,
        {
          email: form.email,
          username: form.username,
          password: form.password,
        },
        {
          withCredentials: true, // Important: sends cookies
        },
      );

      console.log("Signup response:", response.data);

      if (response.data.success) {
        // Success! Navigate to dashboard
        alert("Account created successfully!");
        window.location.href = process.env.REACT_APP_DASHBOARD_URL;
      } else {
        // Show error message from backend
        setErrors({ general: response.data.message });
      }
    } catch (error) {
      console.error("Signup error:", error);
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
        <h2 className="zd-auth-title">Create an account</h2>
        <p className="zd-auth-sub">Start your investment journey today</p>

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
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? "zd-invalid" : ""}
              disabled={loading}
            />
            {errors.email && <span className="zd-err">{errors.email}</span>}
          </div>

          <div className="zd-field">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Choose a username"
              autoComplete="username"
              value={form.username}
              onChange={handleChange}
              className={errors.username ? "zd-invalid" : ""}
              disabled={loading}
            />
            {errors.username && (
              <span className="zd-err">{errors.username}</span>
            )}
          </div>

          <div className="zd-field">
            <label htmlFor="password">Password</label>
            <div className="zd-pw-wrap">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Min. 8 characters"
                autoComplete="new-password"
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

          <button type="submit" className="zd-auth-btn" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="zd-auth-footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}
