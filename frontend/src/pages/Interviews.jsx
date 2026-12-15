
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";

function Interviews() {
    const navigate = useNavigate();

    const [applicationId, setApplicationId] = useState("");
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const loadInterviews = async (event) => {
        if (event) event.preventDefault();

        if (!applicationId.trim()) {
            setError("Please enter an application ID.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setMessage("");

            const response = await API.get(
                `/interviews/application/${applicationId.trim()}`
            );

            setInterviews(
                Array.isArray(response.data) ? response.data : []
            );

            if (!response.data || response.data.length === 0) {
                setMessage("No interviews found for this application.");
            }
        } catch (err) {
            console.error("Unable to load interviews:", err);

            setError(
                err.response?.status === 401
                    ? "Access denied. Please check your backend security configuration."
                    : err.response?.data?.message ||
                      "Unable to load interviews. Please try again."
            );

            setInterviews([]);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateTime) => {
        if (!dateTime) return "Not provided";

        const date = new Date(dateTime);

        return Number.isNaN(date.getTime())
            ? dateTime
            : date.toLocaleString();
    };

    const getResultStyle = (result) => {
        switch (result) {
            case "SELECTED":
                return {
                    backgroundColor: "#dcfce7",
                    color: "#166534"
                };

            case "REJECTED":
                return {
                    backgroundColor: "#fee2e2",
                    color: "#991b1b"
                };

            case "ON_HOLD":
                return {
                    backgroundColor: "#fef3c7",
                    color: "#92400e"
                };

            default:
                return {
                    backgroundColor: "#e2e8f0",
                    color: "#475569"
                };
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case "COMPLETED":
                return {
                    backgroundColor: "#dcfce7",
                    color: "#166534"
                };

            case "CANCELLED":
                return {
                    backgroundColor: "#fee2e2",
                    color: "#991b1b"
                };

            default:
                return {
                    backgroundColor: "#fef3c7",
                    color: "#92400e"
                };
        }
    };

    const cardStyle = {
        backgroundColor: "#ffffff",
        padding: "24px",
        borderRadius: "14px",
        border: "1px solid #e2e8f0",
        boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
        marginBottom: "18px"
    };

    const buttonStyle = {
        padding: "10px 16px",
        border: "none",
        borderRadius: "8px",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        fontWeight: "bold",
        cursor: "pointer"
    };

    const detailStyle = {
        margin: "12px 0",
        color: "#334155",
        lineHeight: "1.6"
    };

    const badgeStyle = {
        display: "inline-block",
        padding: "7px 12px",
        borderRadius: "20px",
        fontWeight: "bold",
        fontSize: "13px"
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                padding: "30px 18px",
                background: "linear-gradient(135deg, #eff6ff, #f8fafc)",
                fontFamily: "Arial, sans-serif",
                color: "#1e293b"
            }}
        >
            <div style={{ maxWidth: "850px", margin: "0 auto" }}>

                {/* Header */}
                <header
                    style={{
                        ...cardStyle,
                        background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
                        color: "white"
                    }}
                >
                    <button
                        onClick={() => navigate("/dashboard")}
                        style={{
                            ...buttonStyle,
                            backgroundColor: "rgba(255,255,255,0.18)",
                            border: "1px solid rgba(255,255,255,0.4)"
                        }}
                    >
                        ← Back to Dashboard
                    </button>

                    <h1 style={{ marginBottom: "8px" }}>
                        My Interviews
                    </h1>

                    <p style={{ marginBottom: 0, color: "#dbeafe" }}>
                        View your interview schedule, attendance,
                        results and interviewer feedback.
                    </p>
                </header>

                {/* Search Interviews */}
                <section style={cardStyle}>
                    <h2>Find My Interviews</h2>

                    <form onSubmit={loadInterviews}>
                        <label
                            htmlFor="applicationId"
                            style={{
                                display: "block",
                                marginBottom: "8px",
                                fontWeight: "bold"
                            }}
                        >
                            Application ID
                        </label>

                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                                flexWrap: "wrap"
                            }}
                        >
                            <input
                                id="applicationId"
                                type="number"
                                min="1"
                                required
                                value={applicationId}
                                onChange={(event) =>
                                    setApplicationId(event.target.value)
                                }
                                placeholder="Enter application ID"
                                style={{
                                    flex: "1",
                                    minWidth: "180px",
                                    padding: "12px",
                                    border: "1px solid #cbd5e1",
                                    borderRadius: "8px"
                                }}
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                style={{
                                    ...buttonStyle,
                                    opacity: loading ? 0.6 : 1
                                }}
                            >
                                {loading ? "Loading..." : "Find Interviews"}
                            </button>
                        </div>
                    </form>
                </section>

                {/* Error */}
                {error && (
                    <div
                        role="alert"
                        style={{
                            ...cardStyle,
                            color: "#b91c1c",
                            backgroundColor: "#fef2f2"
                        }}
                    >
                        {error}
                    </div>
                )}

                {/* Success / Information Message */}
                {message && (
                    <div
                        role="status"
                        style={{
                            ...cardStyle,
                            color: "#166534",
                            backgroundColor: "#f0fdf4"
                        }}
                    >
                        {message}
                    </div>
                )}

                {/* Interview Cards */}
                {interviews.map((interview) => {
                    const result =
                        interview.interviewResult || "PENDING";

                    const attendance =
                        interview.attendance || "PENDING";

                    return (
                        <section
                            key={interview.interviewId}
                            style={cardStyle}
                        >
                            {/* Interview Heading */}
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    gap: "12px",
                                    flexWrap: "wrap"
                                }}
                            >
                                <h2 style={{ marginTop: 0 }}>
                                    Interview #{interview.interviewId}
                                </h2>

                                <span
                                    style={{
                                        ...badgeStyle,
                                        ...getStatusStyle(interview.status)
                                    }}
                                >
                                    {interview.status || "Unknown"}
                                </span>
                            </div>

                            {/* Interview Details */}
                            <h3 style={{ color: "#1d4ed8" }}>
                                Interview Details
                            </h3>

                            <p style={detailStyle}>
                                <strong>Application ID:</strong>{" "}
                                {interview.applicationId}
                            </p>

                            <p style={detailStyle}>
                                <strong>Interview Round:</strong>{" "}
                                {interview.interviewRound || "Not provided"}
                            </p>

                            <p style={detailStyle}>
                                <strong>Date and Time:</strong>{" "}
                                {formatDate(interview.interviewDateTime)}
                            </p>

                            <p style={detailStyle}>
                                <strong>Mode:</strong>{" "}
                                {interview.interviewMode || "Not provided"}
                            </p>

                            <p style={detailStyle}>
                                <strong>Interviewer:</strong>{" "}
                                {interview.interviewerName || "Not assigned"}
                            </p>

                            {interview.meetingLink && (
                                <p style={detailStyle}>
                                    <strong>Meeting Link:</strong>{" "}
                                    <a
                                        href={interview.meetingLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{ color: "#2563eb" }}
                                    >
                                        Join Meeting
                                    </a>
                                </p>
                            )}

                            {interview.interviewLocation && (
                                <p style={detailStyle}>
                                    <strong>Location:</strong>{" "}
                                    {interview.interviewLocation}
                                </p>
                            )}

                            <p style={detailStyle}>
                                <strong>Notes:</strong>{" "}
                                {interview.notes || "No notes"}
                            </p>

                            <hr
                                style={{
                                    border: "none",
                                    borderTop: "1px solid #e2e8f0",
                                    margin: "22px 0"
                                }}
                            />

                            {/* Attendance */}
                            <h3 style={{ color: "#1d4ed8" }}>
                                Attendance
                            </h3>

                            <p style={detailStyle}>
                                <strong>Attendance Status:</strong>{" "}
                                <span
                                    style={{
                                        ...badgeStyle,
                                        backgroundColor:
                                            attendance === "PRESENT"
                                                ? "#dcfce7"
                                                : attendance === "ABSENT"
                                                ? "#fee2e2"
                                                : "#e2e8f0",
                                        color:
                                            attendance === "PRESENT"
                                                ? "#166534"
                                                : attendance === "ABSENT"
                                                ? "#991b1b"
                                                : "#475569"
                                    }}
                                >
                                    {attendance}
                                </span>
                            </p>

                            <hr
                                style={{
                                    border: "none",
                                    borderTop: "1px solid #e2e8f0",
                                    margin: "22px 0"
                                }}
                            />

                            {/* Interview Result */}
                            <h3 style={{ color: "#1d4ed8" }}>
                                Interview Result
                            </h3>

                            <div
                                style={{
                                    padding: "18px",
                                    borderRadius: "10px",
                                    ...getResultStyle(result)
                                }}
                            >
                                <h2 style={{ margin: "0 0 8px" }}>
                                    {result === "SELECTED"
                                        ? "Congratulations! You are Selected"
                                        : result === "REJECTED"
                                        ? "Not Selected"
                                        : result === "ON_HOLD"
                                        ? "Your Result is On Hold"
                                        : "Your Result is Pending"}
                                </h2>

                                <p style={{ margin: 0 }}>
                                    {result === "SELECTED"
                                        ? "You have successfully cleared this interview round."
                                        : result === "REJECTED"
                                        ? "Unfortunately, you have not cleared this interview round."
                                        : result === "ON_HOLD"
                                        ? "Your interview result is currently on hold. Please wait for an update."
                                        : "The admin has not published your interview result yet."}
                                </p>
                            </div>

                            {/* Feedback */}
                            <h3 style={{ color: "#1d4ed8", marginTop: "22px" }}>
                                Interview Feedback
                            </h3>

                            <div
                                style={{
                                    backgroundColor: "#f8fafc",
                                    padding: "16px",
                                    borderRadius: "8px",
                                    border: "1px solid #e2e8f0"
                                }}
                            >
                                {interview.feedback
                                    ? interview.feedback
                                    : "Feedback has not been provided yet."}
                            </div>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}

export default Interviews;
