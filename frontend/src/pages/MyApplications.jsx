import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8081";

function MyApplications() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const getStudent = () => {
        try {
            return JSON.parse(localStorage.getItem("student"));
        } catch {
            return null;
        }
    };

    const student = getStudent();

    useEffect(() => {
        if (!student?.studentId) {
            navigate("/", { replace: true });
            return;
        }

        loadApplications(student.studentId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadApplications = async (studentId) => {
        setLoading(true);
        setError("");

        try {
            const response = await axios.get(
                `${API_URL}/applications/student/${studentId}`
            );

            setApplications(
                Array.isArray(response.data) ? response.data : []
            );
        } catch (err) {
            console.error(
                "Unable to load applications:",
                err.response?.data || err
            );

            if (err.response?.status === 401) {
                setError(
                    "The backend rejected the request (401). Check your Spring Security configuration."
                );
            } else {
                setError(
                    err.response?.data?.message ||
                    "Unable to load your applications. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    const getStatusStyle = (status) => {
        const value = String(status || "PENDING").toUpperCase();

        if (value === "SHORTLISTED" || value === "SELECTED" || value === "APPROVED") {
            return { backgroundColor: "#dcfce7", color: "#166534" };
        }

        if (value === "REJECTED") {
            return { backgroundColor: "#fee2e2", color: "#991b1b" };
        }

        return { backgroundColor: "#fef3c7", color: "#92400e" };
    };

    return (
        <div style={styles.page}>
            <header style={styles.header}>
                <div>
                    <h1 style={styles.title}>My Applications</h1>
                    <p style={styles.subtitle}>
                        Track the status of your job applications
                    </p>
                </div>

                <div style={styles.headerButtons}>
                    <button
                        style={styles.headerButton}
                        onClick={() => navigate("/dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                        style={styles.headerButton}
                        onClick={() => navigate("/job")}
                    >
                        Browse Jobs
                    </button>
                </div>
            </header>

            <main style={styles.container}>
                <div style={styles.summaryCard}>
                    <div>
                        <h2 style={styles.heading}>
                            Welcome, {student?.firstName || "Student"}
                        </h2>
                        <p style={styles.muted}>
                            Here you can review the applications you have submitted.
                        </p>
                    </div>

                    <div style={styles.countBox}>
                        <div style={styles.count}>{applications.length}</div>
                        <div style={styles.muted}>Applications</div>
                    </div>
                </div>

                {loading && (
                    <div style={styles.messageCard}>
                        Loading your applications...
                    </div>
                )}

                {!loading && error && (
                    <div style={styles.errorCard} role="alert">
                        <h3>Unable to load applications</h3>
                        <p>{error}</p>
                        <button
                            style={styles.primaryButton}
                            onClick={() => loadApplications(student.studentId)}
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {!loading && !error && applications.length === 0 && (
                    <div style={styles.emptyCard}>
                        <div style={styles.emptyIcon}>📄</div>
                        <h2>No Applications Yet</h2>
                        <p style={styles.muted}>
                            You have not submitted any job applications yet.
                        </p>
                        <button
                            style={styles.primaryButton}
                            onClick={() => navigate("/job")}
                        >
                            Explore Jobs
                        </button>
                    </div>
                )}

                {!loading && !error && applications.length > 0 && (
                    <div style={styles.list}>
                        {applications.map((application, index) => {
                            const job = application.job || {};
                            const applicationId =
                                application.applicationId ??
                                application.id ??
                                `${job.jobId ?? "job"}-${index}`;

                            const status =
                                application.applicationStatus ||
                                application.status ||
                                "PENDING";

                            return (
                                <article
                                    key={applicationId}
                                    style={styles.applicationCard}
                                >
                                    <div style={styles.cardTop}>
                                        <div style={styles.companyIcon}>
                                            {(job.companyName || "C")
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>

                                        <div style={styles.jobInfo}>
                                            <h2 style={styles.jobTitle}>
                                                {job.role ||
                                                    application.jobRole ||
                                                    "Job Role"}
                                            </h2>
                                            <p style={styles.company}>
                                                {job.companyName ||
                                                    application.companyName ||
                                                    "Company"}
                                            </p>
                                        </div>

                                        <span
                                            style={{
                                                ...styles.status,
                                                ...getStatusStyle(status)
                                            }}
                                        >
                                            {status}
                                        </span>
                                    </div>

                                    <div style={styles.details}>
                                        <Detail
                                            label="Job Code"
                                            value={job.jobCode || application.jobCode}
                                        />
                                        <Detail
                                            label="Location"
                                            value={job.location || application.location}
                                        />
                                        <Detail
                                            label="Application ID"
                                            value={
                                                application.applicationId ??
                                                application.id
                                            }
                                        />
                                        <Detail
                                            label="Applied On"
                                            value={
                                                application.appliedAt
                                                    ? new Date(application.appliedAt).toLocaleDateString()
                                                    : application.applicationDate
                                                        ? new Date(application.applicationDate).toLocaleDateString()
                                                        : "Not provided"
                                            }
                                        />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}

function Detail({ label, value }) {
    return (
        <div style={styles.detail}>
            <div style={styles.detailLabel}>{label}</div>
            <div style={styles.detailValue}>
                {value !== null && value !== undefined && value !== ""
                    ? value
                    : "Not provided"}
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        backgroundColor: "#f4f7fb",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#1f2937"
    },
    header: {
        background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
        color: "white",
        padding: "22px 5%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "18px",
        flexWrap: "wrap"
    },
    title: { margin: 0, fontSize: "28px" },
    subtitle: { margin: "7px 0 0", color: "#dbeafe" },
    headerButtons: { display: "flex", gap: "10px", flexWrap: "wrap" },
    headerButton: {
        padding: "10px 15px",
        border: "1px solid rgba(255,255,255,0.4)",
        borderRadius: "7px",
        backgroundColor: "rgba(255,255,255,0.12)",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold"
    },
    container: {
        maxWidth: "1100px",
        margin: "30px auto",
        padding: "0 20px 40px"
    },
    summaryCard: {
        backgroundColor: "white",
        borderRadius: "14px",
        padding: "25px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        flexWrap: "wrap",
        boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
        marginBottom: "25px"
    },
    heading: { margin: 0, fontSize: "23px" },
    muted: { color: "#64748b", lineHeight: 1.6 },
    countBox: {
        backgroundColor: "#eff6ff",
        padding: "15px 24px",
        borderRadius: "10px",
        textAlign: "center"
    },
    count: { color: "#2563eb", fontSize: "30px", fontWeight: "bold" },
    messageCard: {
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "12px",
        textAlign: "center"
    },
    errorCard: {
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "12px",
        textAlign: "center",
        color: "#991b1b"
    },
    emptyCard: {
        backgroundColor: "white",
        padding: "55px 25px",
        borderRadius: "14px",
        textAlign: "center",
        boxShadow: "0 4px 16px rgba(0,0,0,0.05)"
    },
    emptyIcon: { fontSize: "45px" },
    primaryButton: {
        padding: "12px 20px",
        border: "none",
        borderRadius: "7px",
        backgroundColor: "#2563eb",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold"
    },
    list: { display: "grid", gap: "18px" },
    applicationCard: {
        backgroundColor: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        padding: "24px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.04)"
    },
    cardTop: {
        display: "flex",
        alignItems: "center",
        gap: "14px",
        flexWrap: "wrap"
    },
    companyIcon: {
        width: "50px",
        height: "50px",
        borderRadius: "12px",
        backgroundColor: "#dbeafe",
        color: "#1d4ed8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "23px",
        fontWeight: "bold"
    },
    jobInfo: { flex: 1, minWidth: "150px" },
    jobTitle: { margin: 0, fontSize: "20px" },
    company: { margin: "5px 0 0", color: "#64748b" },
    status: {
        padding: "7px 12px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "bold"
    },
    details: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: "14px",
        marginTop: "22px",
        paddingTop: "18px",
        borderTop: "1px solid #e5e7eb"
    },
    detail: { minWidth: 0 },
    detailLabel: {
        fontSize: "12px",
        color: "#64748b",
        marginBottom: "5px"
    },
    detailValue: {
        fontSize: "14px",
        fontWeight: "bold",
        overflowWrap: "anywhere"
    }
};

export default MyApplications;