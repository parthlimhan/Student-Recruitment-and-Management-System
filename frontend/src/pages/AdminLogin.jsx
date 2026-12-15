
// src/pages/AdminLogin.jsx

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8081";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/admins/login`, {
        email: email.trim(),
        password,
      });

      const admin = response.data;

      if (!admin || !admin.adminId) {
        setError("Login response is missing administrator details.");
        return;
      }

      localStorage.setItem("admin", JSON.stringify(admin));

      // Retained for your current HTTP Basic authentication setup.
      sessionStorage.setItem(
        "adminCredentials",
        JSON.stringify({
          email: email.trim(),
          password,
        })
      );

      navigate("/admin/dashboard");
    } catch (err) {
      console.error("Admin login failed:", err);
      console.error("Backend response:", err.response?.data);

      setError(
        err.response?.data?.message ||
          "Login failed. Please check your email and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.page}>
      <div style={styles.backgroundGlow} />

      <section style={styles.layout}>
        <aside style={styles.welcomePanel}>
          <div style={styles.brand}>
            <div style={styles.brandIcon}>S</div>
            <span>CampusConnect</span>
          </div>

          <div style={styles.welcomeContent}>
            <span style={styles.eyebrow}>ADMINISTRATION PORTAL</span>

            <h1 style={styles.welcomeTitle}>
              Manage talent.
              <br />
              Shape futures.
            </h1>

            <p style={styles.welcomeText}>
              Your central workspace for managing student registrations,
              placement activities, and recruitment applications.
            </p>

            <div style={styles.featureList}>
              <div style={styles.feature}>
                <span style={styles.featureIcon}>✓</span>
                <span>Review student registration requests</span>
              </div>

              <div style={styles.feature}>
                <span style={styles.featureIcon}>✓</span>
                <span>Manage recruitment activities</span>
              </div>

              <div style={styles.feature}>
                <span style={styles.featureIcon}>✓</span>
                <span>Track placement applications</span>
              </div>
            </div>
          </div>

          <p style={styles.panelFooter}>
            Student Recruitment and Management System
          </p>
        </aside>

        <section style={styles.formPanel}>
          <div style={styles.mobileBrand}>
            <div style={styles.brandIcon}>S</div>
            <span>CampusConnect</span>
          </div>

          <div style={styles.formHeader}>
            <div style={styles.adminIcon}>
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                <circle cx="12" cy="15" r="1" />
                <path d="M12 16v2" />
              </svg>
            </div>

            <span style={styles.formEyebrow}>WELCOME BACK</span>
            <h2 style={styles.formTitle}>Admin Login</h2>
            <p style={styles.formSubtitle}>
              Sign in to access your administration workspace.
            </p>
          </div>

          {error && (
            <div style={styles.error} role="alert">
              <span style={styles.errorIcon}>!</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} style={styles.form}>
            <div style={styles.field}>
              <label htmlFor="admin-email" style={styles.label}>
                Email address
              </label>

              <div style={styles.inputWrap}>
                <span style={styles.inputIcon} aria-hidden="true">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>

                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@example.com"
                  autoComplete="username"
                  required
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.field}>
              <label htmlFor="admin-password" style={styles.label}>
                Password
              </label>

              <div style={styles.inputWrap}>
                <span style={styles.inputIcon} aria-hidden="true">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>
                </span>

                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  style={styles.input}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  style={styles.visibilityButton}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                ...styles.loginButton,
                opacity: loading ? 0.75 : 1,
                cursor: loading ? "wait" : "pointer",
              }}
            >
              {loading ? (
                <>
                  <span style={styles.spinner} />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to Dashboard
                  <span style={styles.arrow}>→</span>
                </>
              )}
            </button>
          </form>

          <div style={styles.secureNote}>
            <span style={styles.secureDot} />
            Administrator access
          </div>

          <div style={styles.divider}>
            <span>OR</span>
          </div>

          <button
            type="button"
            onClick={() => navigate("/")}
            style={styles.backButton}
          >
            <span style={styles.backArrow}>←</span>
            Back to Student Login
          </button>

          <p style={styles.copyright}>
            © {new Date().getFullYear()} CampusConnect
          </p>
        </section>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    boxSizing: "border-box",
    padding: "36px 22px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #e0f2fe 100%)",
    fontFamily: "'Segoe UI', Arial, sans-serif",
    color: "#172554",
  },
  backgroundGlow: {
    position: "absolute",
    width: "360px",
    height: "360px",
    borderRadius: "50%",
    background: "rgba(99, 102, 241, 0.12)",
    filter: "blur(70px)",
    top: "-130px",
    right: "-80px",
    pointerEvents: "none",
  },
  layout: {
    width: "100%",
    maxWidth: "1040px",
    minHeight: "650px",
    display: "grid",
    gridTemplateColumns: "1fr 0.95fr",
    background: "#ffffff",
    borderRadius: "26px",
    overflow: "hidden",
    boxShadow: "0 30px 80px rgba(30, 41, 99, 0.14)",
    position: "relative",
    zIndex: 1,
  },
  welcomePanel: {
    padding: "38px 42px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    color: "#ffffff",
    background:
      "radial-gradient(circle at 15% 85%, rgba(56, 189, 248, 0.25), transparent 35%), linear-gradient(145deg, #172554 0%, #3730a3 52%, #4f46e5 100%)",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "19px",
    fontWeight: 750,
    letterSpacing: "0.2px",
  },
  brandIcon: {
    width: "42px",
    height: "42px",
    borderRadius: "13px",
    display: "grid",
    placeItems: "center",
    background: "rgba(255,255,255,0.17)",
    border: "1px solid rgba(255,255,255,0.25)",
    fontSize: "23px",
    fontWeight: 800,
  },
  welcomeContent: { margin: "45px 0" },
  eyebrow: {
    display: "inline-block",
    color: "#c7d2fe",
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "2px",
    marginBottom: "22px",
  },
  welcomeTitle: {
    fontSize: "clamp(32px, 4vw, 44px)",
    lineHeight: 1.15,
    letterSpacing: "-1.4px",
    margin: "0 0 22px",
  },
  welcomeText: {
    maxWidth: "370px",
    color: "#e0e7ff",
    fontSize: "15px",
    lineHeight: 1.8,
    margin: "0 0 28px",
  },
  featureList: { display: "grid", gap: "17px" },
  feature: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#eef2ff",
    fontSize: "13px",
  },
  featureIcon: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    display: "grid",
    placeItems: "center",
    background: "rgba(165, 180, 252, 0.2)",
    color: "#c7d2fe",
    fontWeight: 800,
    flexShrink: 0,
  },
  panelFooter: {
    color: "#c7d2fe",
    fontSize: "11px",
    margin: 0,
  },
  formPanel: {
    padding: "45px clamp(25px, 4vw, 48px) 28px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  mobileBrand: {
    display: "none",
    alignItems: "center",
    gap: "10px",
    marginBottom: "28px",
    fontWeight: 750,
  },
  formHeader: { marginBottom: "28px" },
  adminIcon: {
    width: "58px",
    height: "58px",
    display: "grid",
    placeItems: "center",
    borderRadius: "18px",
    background: "#eef2ff",
    color: "#4f46e5",
    marginBottom: "22px",
  },
  formEyebrow: {
    display: "block",
    color: "#6366f1",
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "1.8px",
    marginBottom: "8px",
  },
  formTitle: {
    fontSize: "32px",
    letterSpacing: "-0.8px",
    margin: "0 0 10px",
    color: "#172554",
  },
  formSubtitle: {
    fontSize: "14px",
    lineHeight: 1.6,
    color: "#64748b",
    margin: 0,
  },
  form: { display: "grid", gap: "20px" },
  field: { display: "grid", gap: "9px" },
  label: { color: "#334155", fontSize: "13px", fontWeight: 700 },
  inputWrap: {
    display: "flex",
    alignItems: "center",
    minWidth: 0,
    border: "1px solid #dbe3f0",
    borderRadius: "12px",
    background: "#fbfdff",
    transition: "border-color 0.2s",
  },
  inputIcon: {
    display: "grid",
    placeItems: "center",
    color: "#818cf8",
    paddingLeft: "14px",
  },
  input: {
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    padding: "14px 12px",
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#1e293b",
    fontSize: "14px",
  },
  visibilityButton: {
    border: "none",
    background: "transparent",
    color: "#4f46e5",
    fontWeight: 700,
    fontSize: "12px",
    cursor: "pointer",
    padding: "10px 13px",
  },
  loginButton: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
    marginTop: "5px",
    padding: "15px 18px",
    border: "none",
    borderRadius: "12px",
    color: "#ffffff",
    background: "linear-gradient(100deg, #4338ca, #6366f1)",
    boxShadow: "0 8px 18px rgba(79, 70, 229, 0.23)",
    fontWeight: 750,
    fontSize: "14px",
  },
  arrow: { fontSize: "20px", lineHeight: 1 },
  spinner: {
    width: "15px",
    height: "15px",
    borderRadius: "50%",
    border: "2px solid rgba(255,255,255,0.45)",
    borderTopColor: "#ffffff",
  },
  secureNote: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    color: "#64748b",
    fontSize: "12px",
    marginTop: "20px",
  },
  secureDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#22c55e",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: "#94a3b8",
    fontSize: "10px",
    fontWeight: 700,
    margin: "22px 0 15px",
  },
  backButton: {
    width: "100%",
    padding: "13px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    border: "1px solid #dbe3f0",
    borderRadius: "12px",
    background: "#ffffff",
    color: "#334155",
    fontWeight: 700,
    fontSize: "13px",
    cursor: "pointer",
  },
  backArrow: { fontSize: "18px" },
  error: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    padding: "12px",
    marginBottom: "18px",
    border: "1px solid #fecaca",
    borderRadius: "10px",
    background: "#fef2f2",
    color: "#b91c1c",
    fontSize: "13px",
    lineHeight: 1.5,
  },
  errorIcon: {
    width: "19px",
    height: "19px",
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    borderRadius: "50%",
    background: "#fee2e2",
    fontWeight: 800,
  },
  copyright: {
    margin: "24px 0 0",
    textAlign: "center",
    color: "#94a3b8",
    fontSize: "11px",
  },
};

export default AdminLogin;