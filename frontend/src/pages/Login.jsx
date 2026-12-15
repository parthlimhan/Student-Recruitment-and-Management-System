import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginStudent } from "../services/studentService";

function Login() {
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await loginStudent(loginData);

            localStorage.setItem("student", JSON.stringify(response));

            alert(response.message || "Login successful!");
            navigate("/dashboard");
        } catch (error) {
            console.error("Student login error:", error);

            if (error.response) {
                alert(
                    error.response.data?.message ||
                    "Login failed. Please check your email and password."
                );
            } else {
                alert("Unable to connect to the server. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const styles = {
        page: {
            minHeight: "100vh",
            background:
                "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #2563eb 100%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "30px 20px",
            boxSizing: "border-box",
            fontFamily: "'Segoe UI', Arial, sans-serif"
        },
        heading: {
            textAlign: "center",
            color: "white",
            marginBottom: "30px",
            maxWidth: "700px"
        },
        logo: {
            width: "70px",
            height: "70px",
            margin: "0 auto 18px",
            borderRadius: "18px",
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "32px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)"
        },
        card: {
            width: "100%",
            maxWidth: "420px",
            backgroundColor: "white",
            borderRadius: "18px",
            padding: "35px",
            boxSizing: "border-box",
            boxShadow: "0 20px 50px rgba(0,0,0,0.25)"
        },
        input: {
            width: "100%",
            padding: "13px 14px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            outline: "none",
            boxSizing: "border-box",
            fontSize: "14px",
            backgroundColor: "#f9fafb"
        },
        label: {
            display: "block",
            marginBottom: "7px",
            color: "#374151",
            fontSize: "14px",
            fontWeight: "600"
        },
        studentButton: {
            width: "100%",
            padding: "13px",
            background: loading
                ? "#93c5fd"
                : "linear-gradient(90deg, #2563eb, #1d4ed8)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: "700",
            fontSize: "15px",
            boxShadow: "0 5px 15px rgba(37,99,235,0.25)"
        },
        secondaryButton: {
            width: "100%",
            padding: "12px",
            marginTop: "12px",
            backgroundColor: "white",
            color: "#2563eb",
            border: "1px solid #2563eb",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "700",
            fontSize: "14px"
        },
        adminButton: {
            width: "100%",
            padding: "13px",
            marginTop: "16px",
            background: "linear-gradient(90deg, #111827, #374151)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "700",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "9px"
        }
    };

    return (
        <div style={styles.page}>
            {/* System heading */}
            <div style={styles.heading}>
                <div style={styles.logo}>🎓</div>

                <h1
                    style={{
                        margin: 0,
                        fontSize: "32px",
                        fontWeight: "700",
                        letterSpacing: "0.3px"
                    }}
                >
                    Student Recruitment and
                    <br />
                    Management System
                </h1>

                <p
                    style={{
                        marginTop: "10px",
                        marginBottom: 0,
                        color: "#dbeafe",
                        fontSize: "15px"
                    }}
                >
                    Connect. Apply. Grow.
                </p>
            </div>

            {/* Login card */}
            <div style={styles.card}>
                <div
                    style={{
                        textAlign: "center",
                        marginBottom: "25px"
                    }}
                >
                    <h2
                        style={{
                            margin: 0,
                            color: "#111827",
                            fontSize: "26px"
                        }}
                    >
                        Student Login
                    </h2>

                    <p
                        style={{
                            marginTop: "8px",
                            marginBottom: 0,
                            color: "#6b7280",
                            fontSize: "14px"
                        }}
                    >
                        Sign in to access your student account
                    </p>
                </div>

                {/* Student login form */}
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: "18px" }}>
                        <label htmlFor="email" style={styles.label}>
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={loginData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                            style={styles.input}
                        />
                    </div>

                    <div style={{ marginBottom: "22px" }}>
                        <label htmlFor="password" style={styles.label}>
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={loginData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            required
                            style={styles.input}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={styles.studentButton}
                    >
                        {loading ? "Signing In..." : "Sign In"}
                    </button>
                </form>

                {/* Student registration */}
                <div
                    style={{
                        marginTop: "28px",
                        paddingTop: "24px",
                        borderTop: "1px solid #e5e7eb",
                        textAlign: "center"
                    }}
                >
                    <p
                        style={{
                            margin: 0,
                            color: "#6b7280",
                            fontSize: "14px"
                        }}
                    >
                        Don't have a student account?
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/register")}
                        style={styles.secondaryButton}
                    >
                        Create New Student Account
                    </button>
                </div>

                {/* Admin login */}
                <div
                    style={{
                        marginTop: "24px",
                        paddingTop: "22px",
                        borderTop: "1px solid #e5e7eb",
                        textAlign: "center"
                    }}
                >
                    <div
                        style={{
                            fontSize: "14px",
                            color: "#4b5563",
                            marginBottom: "4px",
                            fontWeight: "600"
                        }}
                    >
                        Are you an administrator?
                    </div>

                    <p
                        style={{
                            margin: "6px 0 0",
                            color: "#6b7280",
                            fontSize: "13px"
                        }}
                    >
                        Access student approvals, jobs and applications.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/admin-login")}
                        style={styles.adminButton}
                    >
                        <span aria-hidden="true">🔐</span>
                        Login as Admin
                    </button>
                </div>
            </div>

            {/* Footer */}
            <p
                style={{
                    marginTop: "25px",
                    color: "#bfdbfe",
                    fontSize: "12px",
                    textAlign: "center"
                }}
            >
                © 2026 Student Recruitment and Management System
            </p>
        </div>
    );
}

export default Login;
