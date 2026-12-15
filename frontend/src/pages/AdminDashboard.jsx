import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8081";

export default function AdminDashboard() {
    const navigate = useNavigate();

    const [students, setStudents] = useState([]);
    const [pendingStudents, setPendingStudents] = useState([]);
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const admin = (() => {
        try {
            return JSON.parse(localStorage.getItem("admin"));
        } catch {
            return null;
        }
    })();

    const credentials = (() => {
        try {
            return JSON.parse(sessionStorage.getItem("adminCredentials"));
        } catch {
            return null;
        }
    })();

    const authConfig = credentials?.email && credentials?.password
        ? {
            auth: {
                username: credentials.email,
                password: credentials.password
            }
        }
        : {};

    useEffect(() => {
        if (!admin) {
            navigate("/admin-login", { replace: true });
            return;
        }

        loadDashboard();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadDashboard = async () => {
        setLoading(true);
        setError("");

        try {
            const results = await Promise.allSettled([
                axios.get(`${API_URL}/students`, authConfig),
                axios.get(
                    `${API_URL}/admins/students/pending`,
                    authConfig
                ),
                axios.get(`${API_URL}/jobs/active`, authConfig),
                axios.get(`${API_URL}/applications`, authConfig)
            ]);

            const [studentResult, pendingResult, jobResult, appResult] =
                results;

            const failed = results.some(
                result => result.status === "rejected"
            );

            if (studentResult.status === "fulfilled") {
                setStudents(
                    Array.isArray(studentResult.value.data)
                        ? studentResult.value.data
                        : []
                );
            }

            if (pendingResult.status === "fulfilled") {
                const data = pendingResult.value.data;

                setPendingStudents(
                    Array.isArray(data)
                        ? data
                        : Array.isArray(data?.students)
                            ? data.students
                            : []
                );
            }

            if (jobResult.status === "fulfilled") {
                setJobs(
                    Array.isArray(jobResult.value.data)
                        ? jobResult.value.data
                        : []
                );
            }

            if (appResult.status === "fulfilled") {
                setApplications(
                    Array.isArray(appResult.value.data)
                        ? appResult.value.data
                        : []
                );
            }

            if (failed) {
                setError(
                    "Some dashboard information could not load. " +
                    "Check backend security and the failed API requests."
                );
            }
        } catch (err) {
            console.error("Dashboard loading error:", err);
            setError("Unable to load dashboard information.");
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("admin");
        sessionStorage.removeItem("adminCredentials");
        navigate("/admin-login", { replace: true });
    };

    const stats = [
        {
            label: "Total Students",
            value: students.length,
            icon: "👨‍🎓",
            color: "#dbeafe",
            destination: "/student-management"
        },
        {
            label: "Pending Approvals",
            value: pendingStudents.length,
            icon: "⏳",
            color: "#fef3c7",
            destination: "/student-approval"
        },
        {
            label: "Active Jobs",
            value: jobs.length,
            icon: "💼",
            color: "#dcfce7",
            destination: "/job"
        },
        {
            label: "Job Applications",
            value: applications.length,
            icon: "📄",
            color: "#ede9fe",
            destination: "/admin/applications"
        }
    ];

    const recentApplications = [...applications]
        .sort((a, b) =>
            new Date(b.appliedAt || 0) - new Date(a.appliedAt || 0)
        )
        .slice(0, 5);

    return (
        <div style={s.page}>
            <aside style={s.sidebar}>
                <div style={s.brand}>
                    <div style={s.brandIcon}>C</div>
                    <div>
                        <strong>CampusConnect</strong>
                        <small>Admin Portal</small>
                    </div>
                </div>

                <p style={s.menuTitle}>MAIN MENU</p>

                <button
                    style={s.activeMenu}
                    onClick={() => navigate("/admin/dashboard")}
                >
                    🏠 Dashboard
                </button>

                <button
                    style={s.menu}
                    onClick={() => navigate("/student-approval")}
                >
                    ✓ Student Approval
                </button>

                <button
                    style={s.menu}
                    onClick={() => navigate("/student-management")}
                >
                    👥 Student Management
                </button>

                <button
                    style={s.menu}
                    onClick={() => navigate("/admin/jobs")}
                >
                    💼 Job Management
                </button>

                <button
                    style={s.menu}
                    onClick={() => navigate("/admin/applications")}
                >
                    📄 Applications
                </button>

                <button
                    style={s.menu}
                    onClick={() => navigate("/admin/Interviews")}>
                    📅 Interview Management
                </button>

                {/* NEW: COMPANY MANAGEMENT */}
                <button
                    style={s.menu}
                    onClick={() => navigate("/admin/companies")}
                >
                    🏢 Company Management
                </button>

                <div style={s.sidebarBottom}>
                    <div style={s.adminInfo}>
                        <div style={s.avatar}>A</div>
                        <div style={{ minWidth: 0 }}>
                            <strong>{admin?.name || admin?.fullName || "Administrator"}</strong>
                            <small>Administrator</small>
                        </div>
                    </div>

                    <button style={s.logout} onClick={logout}>
                        ↪ Logout
                    </button>
                </div>
            </aside>

            <main style={s.main}>
                <header style={s.header}>
                    <div>
                        <h1 style={s.title}>Admin Dashboard</h1>
                        <p style={s.subtitle}>
                            Overview of your student recruitment system
                        </p>
                    </div>

                    <button
                        style={s.refresh}
                        onClick={loadDashboard}
                        disabled={loading}
                    >
                        {loading ? "Loading..." : "↻ Refresh"}
                    </button>
                </header>

                {error && (
                    <div style={s.error}>
                        {error}
                        <button onClick={loadDashboard} style={s.retry}>
                            Retry
                        </button>
                    </div>
                )}

                <section style={s.welcome}>
                    <div>
                        <h2>
                            Welcome back, {admin?.name || admin?.fullName || "Admin"}!
                        </h2>
                        <p>
                            Here's what's happening in your recruitment portal.
                        </p>
                    </div>
                    <div style={s.welcomeIcon}>📊</div>
                </section>

                <h2 style={s.sectionTitle}>System Overview</h2>

                <section style={s.statsGrid}>
                    {stats.map(item => (
                        <button
                            key={item.label}
                            style={s.statCard}
                            onClick={() => navigate(item.destination)}
                        >
                            <div style={s.statTop}>
                                <span style={s.statLabel}>{item.label}</span>
                                <span
                                    style={{
                                        ...s.statIcon,
                                        background: item.color
                                    }}
                                >
                                    {item.icon}
                                </span>
                            </div>

                            <div style={s.statNumber}>
                                {loading ? "—" : item.value}
                            </div>

                            <span style={s.statLink}>View details →</span>
                        </button>
                    ))}
                </section>

                <section style={s.contentGrid}>
                    <div style={s.panel}>
                        <div style={s.panelHeader}>
                            <h2>Recent Applications</h2>
                            <button
                                style={s.textButton}
                                onClick={() => navigate("/admin/applications")}
                            >
                                View all →
                            </button>
                        </div>

                        {loading ? (
                            <p style={s.empty}>Loading applications...</p>
                        ) : recentApplications.length === 0 ? (
                            <p style={s.empty}>
                                No applications found.
                            </p>
                        ) : (
                            <div style={s.tableWrap}>
                                <table style={s.table}>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Company</th>
                                            <th>Student ID</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentApplications.map((app, index) => (
                                            <tr key={app.applicationId ?? index}>
                                                <td>
                                                    {app.applicationId ?? "—"}
                                                </td>
                                                <td>
                                                    {app.companyName || "—"}
                                                </td>
                                                <td>
                                                    {app.studentId ?? "—"}
                                                </td>
                                                <td>
                                                    <span style={s.status}>
                                                        {app.status || "PENDING"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    <div style={s.panel}>
                        <h2 style={s.panelHeading}>Quick Actions</h2>

                        <button
                            style={s.action}
                            onClick={() => navigate("/student-approval")}
                        >
                            <span>✓</span>
                            <div>
                                <strong>Review Students</strong>
                                <small>
                                    {pendingStudents.length} pending approval(s)
                                </small>
                            </div>
                            <b>→</b>
                        </button>

                        <button
                            style={s.action}
                            onClick={() => navigate("/student-management")}
                        >
                            <span>👥</span>
                            <div>
                                <strong>Manage Students</strong>
                                <small>View and search student records</small>
                            </div>
                            <b>→</b>
                        </button>

                        <button
                            style={s.action}
                            onClick={() => navigate("/admin/jobs")}
                        >
                            <span>💼</span>
                            <div>
                                <strong>Manage Jobs</strong>
                                <small>Open the job management page</small>
                            </div>
                            <b>→</b>
                        </button>

                        <button
                            style={s.action}
                            onClick={() => navigate("/admin/applications")}
                        >
                            <span>📄</span>
                            <div>
                                <strong>Review Applications</strong>
                                <small>View applicant information</small>
                            </div>
                            <b>→</b>
                        </button>

                        <button
    style={s.action}
    onClick={() => navigate("/admin/interviews")}
>
    <span>📅</span>
    <div>
        <strong>Manage Interviews</strong>
        <small>Schedule interviews and manage feedback and results</small>
    </div>
    <b>→</b>
</button>

                        {/* NEW: COMPANY MANAGEMENT QUICK ACTION */}
                        <button
                            style={s.action}
                            onClick={() => navigate("/admin/companies")}
                        >
                            <span>🏢</span>
                            <div>
                                <strong>Manage Companies</strong>
                                <small>Add, edit, and manage company records</small>
                            </div>
                            <b>→</b>
                        </button>
                    </div>
                </section>

                <footer style={s.footer}>
                    Student Recruitment and Management System
                </footer>
            </main>
        </div>
    );
}

const s = {
    page: {
        minHeight: "100vh",
        display: "flex",
        background: "#f4f7fb",
        color: "#172033",
        fontFamily: "Arial, Helvetica, sans-serif"
    },
    sidebar: {
        width: "245px",
        flexShrink: 0,
        background: "#111c3a",
        color: "#fff",
        padding: "24px 16px",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box"
    },
    brand: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "4px 6px 28px"
    },
    brandIcon: {
        width: "42px",
        height: "42px",
        borderRadius: "12px",
        background: "#4f72ed",
        display: "grid",
        placeItems: "center",
        fontWeight: "bold",
        fontSize: "23px"
    },
    menuTitle: {
        color: "#8795b7",
        fontSize: "11px",
        fontWeight: "bold",
        letterSpacing: "1.5px",
        paddingLeft: "10px",
        marginTop: "10px"
    },
    activeMenu: {
        width: "100%",
        textAlign: "left",
        padding: "13px 12px",
        border: 0,
        borderRadius: "9px",
        background: "#344b88",
        color: "#fff",
        cursor: "pointer",
        marginBottom: "6px",
        fontWeight: "bold"
    },
    menu: {
        width: "100%",
        textAlign: "left",
        padding: "13px 12px",
        border: 0,
        borderRadius: "9px",
        background: "transparent",
        color: "#d0d8ed",
        cursor: "pointer",
        marginBottom: "6px"
    },
    sidebarBottom: {
        marginTop: "auto",
        paddingTop: "30px"
    },
    adminInfo: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "12px 4px",
        overflow: "hidden"
    },
    avatar: {
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        background: "#dbeafe",
        color: "#1d4ed8",
        display: "grid",
        placeItems: "center",
        fontWeight: "bold",
        flexShrink: 0
    },
    logout: {
        width: "100%",
        padding: "12px",
        background: "#263453",
        border: 0,
        borderRadius: "8px",
        color: "white",
        cursor: "pointer",
        marginTop: "10px"
    },
    main: {
        flex: 1,
        minWidth: 0,
        padding: "30px",
        boxSizing: "border-box"
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        marginBottom: "25px"
    },
    title: { margin: 0, fontSize: "28px" },
    subtitle: { color: "#718096", margin: "8px 0 0" },
    refresh: {
        padding: "11px 18px",
        border: "1px solid #d6deeb",
        background: "white",
        borderRadius: "8px",
        cursor: "pointer"
    },
    error: {
        background: "#fee2e2",
        color: "#991b1b",
        borderRadius: "8px",
        padding: "14px",
        marginBottom: "18px"
    },
    retry: {
        marginLeft: "12px",
        padding: "6px 12px",
        cursor: "pointer"
    },
    welcome: {
        background: "linear-gradient(120deg, #2546a8, #5275ed)",
        color: "white",
        borderRadius: "15px",
        padding: "26px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "15px",
        marginBottom: "30px"
    },
    welcomeIcon: { fontSize: "45px" },
    sectionTitle: { fontSize: "19px", marginBottom: "16px" },
    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
        gap: "18px",
        marginBottom: "28px"
    },
    statCard: {
        textAlign: "left",
        border: "1px solid #e7ebf2",
        background: "white",
        borderRadius: "13px",
        padding: "20px",
        cursor: "pointer",
        boxShadow: "0 3px 12px rgba(25,40,70,0.04)"
    },
    statTop: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "8px"
    },
    statLabel: { color: "#64748b", fontSize: "13px" },
    statIcon: {
        width: "40px",
        height: "40px",
        display: "grid",
        placeItems: "center",
        borderRadius: "10px",
        fontSize: "19px"
    },
    statNumber: {
        fontSize: "32px",
        fontWeight: "bold",
        margin: "15px 0 8px"
    },
    statLink: { color: "#3860ce", fontSize: "12px" },
    contentGrid: {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.5fr) minmax(260px, 1fr)",
        gap: "20px"
    },
    panel: {
        background: "white",
        border: "1px solid #e7ebf2",
        borderRadius: "13px",
        padding: "22px",
        minWidth: 0
    },
    panelHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "10px"
    },
    panelHeading: { margin: "0 0 18px", fontSize: "18px" },
    textButton: {
        border: 0,
        background: "transparent",
        color: "#3159c7",
        cursor: "pointer"
    },
    empty: { color: "#718096", padding: "22px 0" },
    tableWrap: { overflowX: "auto" },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        fontSize: "13px",
        textAlign: "left"
    },
    status: {
        display: "inline-block",
        background: "#fef3c7",
        color: "#92400e",
        borderRadius: "20px",
        padding: "5px 9px",
        fontSize: "11px",
        fontWeight: "bold"
    },
    action: {
        display: "flex",
        width: "100%",
        alignItems: "center",
        gap: "12px",
        padding: "14px 0",
        border: 0,
        borderBottom: "1px solid #edf0f5",
        background: "white",
        textAlign: "left",
        cursor: "pointer"
    },
    footer: {
        textAlign: "center",
        color: "#8490a5",
        fontSize: "12px",
        marginTop: "30px"
    }
};