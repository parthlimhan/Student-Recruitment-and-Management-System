import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Jobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // =========================================================
    // LOAD JOBS
    // =========================================================

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "http://localhost:8081/jobs/active"
            );

            console.log("Jobs API response:", response.data);

            setJobs(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );

        } catch (err) {
            console.error(
                "Error loading jobs:",
                err.response?.data || err
            );

            setError(
                "Unable to load jobs. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // =========================================================
    // LOADING SCREEN
    // =========================================================

    if (loading) {
        return (
            <div style={styles.loadingPage}>
                <div style={styles.loadingCard}>

                    <div style={styles.spinner}></div>

                    <h2 style={styles.loadingTitle}>
                        Loading Job Opportunities
                    </h2>

                    <p style={styles.loadingText}>
                        Please wait while we find the latest
                        opportunities for you...
                    </p>

                </div>
            </div>
        );
    }

    // =========================================================
    // ERROR SCREEN
    // =========================================================

    if (error) {
        return (
            <div style={styles.page}>

                <Header navigate={navigate} />

                <div style={styles.centerContainer}>

                    <div style={styles.errorCard}>

                        <div style={styles.errorIcon}>
                            !
                        </div>

                        <h2 style={styles.errorTitle}>
                            Unable to Load Jobs
                        </h2>

                        <p style={styles.errorText}>
                            {error}
                        </p>

                        <button
                            onClick={loadJobs}
                            style={styles.primaryButton}
                        >
                            Try Again
                        </button>

                    </div>

                </div>

            </div>
        );
    }

    // =========================================================
    // PAGE
    // =========================================================

    return (
        <div style={styles.page}>

            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}

            <Header navigate={navigate} />

            {/* ================================================= */}
            {/* MAIN CONTENT */}
            {/* ================================================= */}

            <div style={styles.container}>

                {/* PAGE INTRO */}
                <div style={styles.heroCard}>

                    <div>

                        <div style={styles.smallLabel}>
                            CAREER OPPORTUNITIES
                        </div>

                        <h2 style={styles.heroTitle}>
                            Find Your Next Opportunity 🚀
                        </h2>

                        <p style={styles.heroText}>
                            Explore active job openings and find
                            opportunities that match your skills,
                            experience and career goals.
                        </p>

                    </div>

                    <div style={styles.jobCountBox}>

                        <div style={styles.jobCount}>
                            {jobs.length}
                        </div>

                        <div style={styles.jobCountLabel}>
                            Active Jobs
                        </div>

                    </div>

                </div>

                {/* ================================================= */}
                {/* NO JOBS */}
                {/* ================================================= */}

                {jobs.length === 0 ? (

                    <div style={styles.emptyCard}>

                        <div style={styles.emptyIcon}>
                            💼
                        </div>

                        <h2 style={styles.emptyTitle}>
                            No Active Jobs
                        </h2>

                        <p style={styles.emptyText}>
                            There are currently no active job
                            opportunities available.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/dashboard")
                            }
                            style={styles.primaryButton}
                        >
                            Back to Dashboard
                        </button>

                    </div>

                ) : (

                    <div>

                        {/* SECTION TITLE */}

                        <div style={styles.sectionHeader}>

                            <div>
                                <h2 style={styles.sectionTitle}>
                                    Available Opportunities
                                </h2>

                                <p style={styles.sectionSubtitle}>
                                    Choose a role that matches your
                                    career aspirations.
                                </p>
                            </div>

                            <div style={styles.resultBadge}>
                                {jobs.length}{" "}
                                {jobs.length === 1
                                    ? "Job"
                                    : "Jobs"}
                            </div>

                        </div>

                        {/* ================================================= */}
                        {/* JOB LIST */}
                        {/* ================================================= */}

                        <div>

                            {jobs.map((job) => (

                                <div
                                    key={job.jobId}
                                    style={styles.jobCard}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform =
                                            "translateY(-4px)";
                                        e.currentTarget.style.boxShadow =
                                            "0 15px 35px rgba(37, 99, 235, 0.12)";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform =
                                            "translateY(0)";
                                        e.currentTarget.style.boxShadow =
                                            "0 5px 20px rgba(0,0,0,0.06)";
                                    }}
                                >

                                    {/* ================================================= */}
                                    {/* JOB TOP */}
                                    {/* ================================================= */}

                                    <div style={styles.jobTop}>

                                        <div
                                            style={
                                                styles.companyLogo
                                            }
                                        >
                                            {job.companyName
                                                ? job.companyName
                                                      .charAt(0)
                                                      .toUpperCase()
                                                : "C"}
                                        </div>

                                        <div
                                            style={
                                                styles.companyInfo
                                            }
                                        >

                                            <h2
                                                style={
                                                    styles.companyName
                                                }
                                            >
                                                {job.companyName ||
                                                    "Company"}
                                            </h2>

                                            <h3
                                                style={
                                                    styles.jobRole
                                                }
                                            >
                                                {job.role ||
                                                    "Job Role"}
                                            </h3>

                                        </div>

                                        <div
                                            style={
                                                styles.statusBadge
                                            }
                                        >
                                            <span
                                                style={
                                                    styles.statusDot
                                                }
                                            ></span>

                                            {job.status ||
                                                "ACTIVE"}
                                        </div>

                                    </div>

                                    {/* ================================================= */}
                                    {/* JOB CODE */}
                                    {/* ================================================= */}

                                    <div style={styles.jobCodeRow}>

                                        <span
                                            style={
                                                styles.jobCodeLabel
                                            }
                                        >
                                            JOB CODE
                                        </span>

                                        <span
                                            style={
                                                styles.jobCode
                                            }
                                        >
                                            {job.jobCode ||
                                                "Not Provided"}
                                        </span>

                                    </div>

                                    {/* ================================================= */}
                                    {/* JOB INFORMATION */}
                                    {/* ================================================= */}

                                    <div style={styles.infoGrid}>

                                        <InfoBox
                                            icon="📍"
                                            title="Location"
                                            value={
                                                job.location ||
                                                "Not Provided"
                                            }
                                        />

                                        <InfoBox
                                            icon="👥"
                                            title="Vacancy"
                                            value={
                                                job.vacancy ??
                                                "Not Provided"
                                            }
                                        />

                                        <InfoBox
                                            icon="💰"
                                            title="Package"
                                            value={
                                                job.packageAmount ||
                                                "Not Provided"
                                            }
                                        />

                                        <InfoBox
                                            icon="🏢"
                                            title="Industry"
                                            value={
                                                job.industryType ||
                                                "Not Provided"
                                            }
                                        />

                                        <InfoBox
                                            icon="📚"
                                            title="Department"
                                            value={
                                                job.department ||
                                                "Not Provided"
                                            }
                                        />

                                        <InfoBox
                                            icon="💼"
                                            title="Employment"
                                            value={
                                                job.employmentType ||
                                                "Not Provided"
                                            }
                                        />

                                        <InfoBox
                                            icon="⭐"
                                            title="Experience"
                                            value={`${job.minimumExperience ?? 0} Years`}
                                        />

                                    </div>

                                    {/* ================================================= */}
                                    {/* DESCRIPTION */}
                                    {/* ================================================= */}

                                    <div style={styles.detailSection}>

                                        <h3
                                            style={
                                                styles.detailTitle
                                            }
                                        >
                                            📋 Job Description
                                        </h3>

                                        <p
                                            style={
                                                styles.detailText
                                            }
                                        >
                                            {job.jobDescription ||
                                                "No job description provided."}
                                        </p>

                                    </div>

                                    {/* ================================================= */}
                                    {/* REQUIRED SKILLS */}
                                    {/* ================================================= */}

                                    <div style={styles.detailSection}>

                                        <h3
                                            style={
                                                styles.detailTitle
                                            }
                                        >
                                            🛠️ Required Skills
                                        </h3>

                                        <SkillTags
                                            value={
                                                job.requiredSkills ||
                                                job.mustHaveSkills
                                            }
                                        />

                                    </div>

                                    {/* ================================================= */}
                                    {/* GOOD TO HAVE */}
                                    {/* ================================================= */}

                                    <div style={styles.detailSection}>

                                        <h3
                                            style={
                                                styles.detailTitle
                                            }
                                        >
                                            ✨ Good To Have
                                        </h3>

                                        <p
                                            style={
                                                styles.detailText
                                            }
                                        >
                                            {job.goodToHaveSkills ||
                                                "Not specified"}
                                        </p>

                                    </div>

                                    {/* ================================================= */}
                                    {/* RESPONSIBILITIES */}
                                    {/* ================================================= */}

                                    <div style={styles.detailSection}>

                                        <h3
                                            style={
                                                styles.detailTitle
                                            }
                                        >
                                            🎯 Key Responsibilities
                                        </h3>

                                        <p
                                            style={
                                                styles.detailText
                                            }
                                        >
                                            {job.keyResponsibilities ||
                                                "Not specified"}
                                        </p>

                                    </div>

                                    {/* ================================================= */}
                                    {/* FOOTER */}
                                    {/* ================================================= */}

                                    <div style={styles.jobFooter}>

                                        <div
                                            style={
                                                styles.footerText
                                            }
                                        >
                                            Interested in this
                                            opportunity?
                                        </div>

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    "/apply-job",
                                                    {
                                                        state: {
                                                            job: job
                                                        }
                                                    }
                                                )
                                            }
                                            style={
                                                styles.applyButton
                                            }
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(-2px)";
                                                e.currentTarget.style.boxShadow =
                                                    "0 8px 20px rgba(37, 99, 235, 0.3)";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform =
                                                    "translateY(0)";
                                                e.currentTarget.style.boxShadow =
                                                    "none";
                                            }}
                                        >
                                            Apply Now
                                            <span
                                                style={{
                                                    marginLeft:
                                                        "10px",
                                                    fontSize:
                                                        "18px"
                                                }}
                                            >
                                                →
                                            </span>
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                )}

            </div>

            {/* ================================================= */}
            {/* FOOTER */}
            {/* ================================================= */}

            <div style={styles.footer}>

                <p style={styles.footerMain}>
                    Student Recruitment and Management System
                </p>

                <p style={styles.footerSub}>
                    Connecting students with career opportunities
                </p>

            </div>

        </div>
    );
}

// =========================================================
// HEADER COMPONENT
// =========================================================

function Header({ navigate }) {

    return (
        <div style={styles.header}>

            <div style={styles.headerInner}>

                <div style={styles.brandSection}>

                    <div style={styles.brandIcon}>
                        🎓
                    </div>

                    <div>

                        <h1 style={styles.brandTitle}>
                            Student Recruitment
                        </h1>

                        <p style={styles.brandSubtitle}>
                            and Management System
                        </p>

                    </div>

                </div>

                <button
                    onClick={() =>
                        navigate("/dashboard")
                    }
                    style={styles.dashboardButton}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                            "rgba(255,255,255,0.2)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor =
                            "rgba(255,255,255,0.1)";
                    }}
                >
                    ← Dashboard
                </button>

            </div>

        </div>
    );
}

// =========================================================
// INFORMATION BOX
// =========================================================

function InfoBox({ icon, title, value }) {

    return (
        <div style={styles.infoBox}>

            <div style={styles.infoIcon}>
                {icon}
            </div>

            <div>

                <div style={styles.infoTitle}>
                    {title}
                </div>

                <div style={styles.infoValue}>
                    {value}
                </div>

            </div>

        </div>
    );
}

// =========================================================
// SKILL TAGS
// =========================================================

function SkillTags({ value }) {

    if (!value) {
        return (
            <p style={styles.detailText}>
                No specific skills mentioned.
            </p>
        );
    }

    const skills = value
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill.length > 0);

    if (skills.length <= 1) {
        return (
            <p style={styles.detailText}>
                {value}
            </p>
        );
    }

    return (
        <div style={styles.skillContainer}>

            {skills.map((skill, index) => (

                <span
                    key={index}
                    style={styles.skillTag}
                >
                    {skill}
                </span>

            ))}

        </div>
    );
}

// =========================================================
// STYLES
// =========================================================

const styles = {

    page: {
        minHeight: "100vh",
        backgroundColor: "#f4f7fb",
        fontFamily:
            "Arial, Helvetica, sans-serif",
        color: "#1f2937"
    },

    // =====================================================
    // HEADER
    // =====================================================

    header: {
        background:
            "linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #3b82f6 100%)",
        color: "white",
        boxShadow:
            "0 4px 20px rgba(30,58,138,0.25)"
    },

    headerInner: {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "18px 25px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px"
    },

    brandSection: {
        display: "flex",
        alignItems: "center",
        gap: "14px"
    },

    brandIcon: {
        width: "50px",
        height: "50px",
        borderRadius: "14px",
        backgroundColor:
            "rgba(255,255,255,0.15)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "25px",
        border:
            "1px solid rgba(255,255,255,0.2)"
    },

    brandTitle: {
        margin: 0,
        fontSize: "22px",
        fontWeight: "700",
        letterSpacing: "-0.3px"
    },

    brandSubtitle: {
        margin: "3px 0 0",
        fontSize: "13px",
        color: "#dbeafe"
    },

    dashboardButton: {
        padding: "11px 18px",
        border:
            "1px solid rgba(255,255,255,0.25)",
        borderRadius: "9px",
        cursor: "pointer",
        backgroundColor:
            "rgba(255,255,255,0.1)",
        color: "white",
        fontWeight: "600",
        fontSize: "14px",
        transition: "all 0.2s ease"
    },

    // =====================================================
    // CONTAINER
    // =====================================================

    container: {
        maxWidth: "1150px",
        margin: "0 auto",
        padding: "30px 20px 50px"
    },

    // =====================================================
    // HERO
    // =====================================================

    heroCard: {
        background:
            "linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)",
        borderRadius: "18px",
        padding: "30px",
        marginBottom: "30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "25px",
        border: "1px solid #dbeafe",
        boxShadow:
            "0 5px 20px rgba(37,99,235,0.07)"
    },

    smallLabel: {
        color: "#2563eb",
        fontSize: "12px",
        fontWeight: "800",
        letterSpacing: "1.5px",
        marginBottom: "8px"
    },

    heroTitle: {
        margin: 0,
        fontSize: "28px",
        color: "#111827"
    },

    heroText: {
        margin: "10px 0 0",
        color: "#64748b",
        lineHeight: "1.6",
        maxWidth: "700px",
        fontSize: "15px"
    },

    jobCountBox: {
        minWidth: "120px",
        padding: "18px",
        textAlign: "center",
        backgroundColor: "white",
        borderRadius: "14px",
        border: "1px solid #dbeafe"
    },

    jobCount: {
        fontSize: "34px",
        fontWeight: "800",
        color: "#2563eb"
    },

    jobCountLabel: {
        color: "#64748b",
        fontSize: "13px",
        marginTop: "3px"
    },

    // =====================================================
    // SECTION
    // =====================================================

    sectionHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "18px",
        gap: "15px"
    },

    sectionTitle: {
        margin: 0,
        fontSize: "22px",
        color: "#111827"
    },

    sectionSubtitle: {
        margin: "5px 0 0",
        color: "#64748b",
        fontSize: "14px"
    },

    resultBadge: {
        backgroundColor: "#eff6ff",
        color: "#2563eb",
        padding: "8px 14px",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "700",
        border: "1px solid #dbeafe"
    },

    // =====================================================
    // JOB CARD
    // =====================================================

    jobCard: {
        backgroundColor: "white",
        borderRadius: "18px",
        padding: "28px",
        marginBottom: "22px",
        border: "1px solid #e5e7eb",
        boxShadow:
            "0 5px 20px rgba(0,0,0,0.06)",
        transition:
            "transform 0.25s ease, box-shadow 0.25s ease"
    },

    jobTop: {
        display: "flex",
        alignItems: "center",
        gap: "15px",
        marginBottom: "18px"
    },

    companyLogo: {
        width: "58px",
        height: "58px",
        borderRadius: "15px",
        background:
            "linear-gradient(135deg, #2563eb, #1d4ed8)",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "25px",
        fontWeight: "800",
        flexShrink: 0
    },

    companyInfo: {
        flex: 1
    },

    companyName: {
        margin: 0,
        fontSize: "20px",
        color: "#111827"
    },

    jobRole: {
        margin: "5px 0 0",
        color: "#2563eb",
        fontSize: "16px",
        fontWeight: "600"
    },

    statusBadge: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        backgroundColor: "#dcfce7",
        color: "#166534",
        padding: "7px 12px",
        borderRadius: "20px",
        fontWeight: "700",
        fontSize: "12px",
        flexShrink: 0
    },

    statusDot: {
        width: "7px",
        height: "7px",
        borderRadius: "50%",
        backgroundColor: "#16a34a"
    },

    jobCodeRow: {
        backgroundColor: "#f8fafc",
        borderRadius: "8px",
        padding: "10px 14px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "22px"
    },

    jobCodeLabel: {
        fontSize: "11px",
        fontWeight: "800",
        color: "#64748b",
        letterSpacing: "1px"
    },

    jobCode: {
        fontSize: "13px",
        fontWeight: "700",
        color: "#334155"
    },

    // =====================================================
    // INFORMATION
    // =====================================================

    infoGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(210px, 1fr))",
        gap: "12px",
        marginBottom: "25px"
    },

    infoBox: {
        display: "flex",
        alignItems: "center",
        gap: "11px",
        padding: "14px",
        backgroundColor: "#f8fafc",
        border: "1px solid #eef2f7",
        borderRadius: "11px"
    },

    infoIcon: {
        width: "36px",
        height: "36px",
        borderRadius: "9px",
        backgroundColor: "#eff6ff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "17px",
        flexShrink: 0
    },

    infoTitle: {
        color: "#64748b",
        fontSize: "11px",
        fontWeight: "600",
        marginBottom: "3px"
    },

    infoValue: {
        color: "#1f2937",
        fontSize: "13px",
        fontWeight: "700",
        wordBreak: "break-word"
    },

    // =====================================================
    // DETAILS
    // =====================================================

    detailSection: {
        marginTop: "20px",
        paddingTop: "20px",
        borderTop: "1px solid #eef2f7"
    },

    detailTitle: {
        margin: "0 0 10px",
        fontSize: "15px",
        color: "#1f2937"
    },

    detailText: {
        margin: 0,
        color: "#64748b",
        lineHeight: "1.7",
        fontSize: "14px",
        whiteSpace: "pre-line"
    },

    // =====================================================
    // SKILLS
    // =====================================================

    skillContainer: {
        display: "flex",
        flexWrap: "wrap",
        gap: "8px"
    },

    skillTag: {
        backgroundColor: "#eff6ff",
        color: "#1d4ed8",
        border:
            "1px solid #dbeafe",
        padding: "7px 11px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "600"
    },

    // =====================================================
    // FOOTER
    // =====================================================

    jobFooter: {
        marginTop: "25px",
        paddingTop: "20px",
        borderTop: "1px solid #eef2f7",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "15px"
    },

    footerText: {
        color: "#64748b",
        fontSize: "13px"
    },

    applyButton: {
        padding: "12px 24px",
        background:
            "linear-gradient(135deg, #2563eb, #1d4ed8)",
        color: "white",
        border: "none",
        borderRadius: "9px",
        cursor: "pointer",
        fontWeight: "700",
        fontSize: "14px",
        transition:
            "transform 0.2s ease, box-shadow 0.2s ease"
    },

    // =====================================================
    // EMPTY
    // =====================================================

    emptyCard: {
        backgroundColor: "white",
        borderRadius: "18px",
        padding: "60px 30px",
        textAlign: "center",
        border: "1px solid #e5e7eb",
        boxShadow:
            "0 5px 20px rgba(0,0,0,0.05)"
    },

    emptyIcon: {
        fontSize: "50px",
        marginBottom: "15px"
    },

    emptyTitle: {
        margin: 0,
        color: "#111827"
    },

    emptyText: {
        color: "#64748b",
        margin: "10px 0 25px"
    },

    // =====================================================
    // LOADING
    // =====================================================

    loadingPage: {
        minHeight: "100vh",
        backgroundColor: "#f4f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily:
            "Arial, Helvetica, sans-serif"
    },

    loadingCard: {
        backgroundColor: "white",
        padding: "45px",
        borderRadius: "18px",
        textAlign: "center",
        boxShadow:
            "0 8px 30px rgba(0,0,0,0.08)"
    },

    spinner: {
        width: "45px",
        height: "45px",
        borderRadius: "50%",
        border:
            "4px solid #dbeafe",
        borderTop:
            "4px solid #2563eb",
        margin:
            "0 auto 20px"
    },

    loadingTitle: {
        margin: 0,
        color: "#111827"
    },

    loadingText: {
        color: "#64748b",
        fontSize: "14px"
    },

    // =====================================================
    // ERROR
    // =====================================================

    centerContainer: {
        maxWidth: "600px",
        margin: "80px auto",
        padding: "20px"
    },

    errorCard: {
        backgroundColor: "white",
        borderRadius: "18px",
        padding: "45px 30px",
        textAlign: "center",
        boxShadow:
            "0 8px 30px rgba(0,0,0,0.08)"
    },

    errorIcon: {
        width: "55px",
        height: "55px",
        borderRadius: "50%",
        backgroundColor: "#fee2e2",
        color: "#dc2626",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 15px",
        fontSize: "28px",
        fontWeight: "800"
    },

    errorTitle: {
        margin: 0,
        color: "#111827"
    },

    errorText: {
        color: "#64748b",
        margin:
            "10px 0 25px"
    },

    primaryButton: {
        padding: "12px 25px",
        background:
            "linear-gradient(135deg, #2563eb, #1d4ed8)",
        color: "white",
        border: "none",
        borderRadius: "9px",
        cursor: "pointer",
        fontWeight: "700",
        fontSize: "14px"
    },

    // =====================================================
    // PAGE FOOTER
    // =====================================================

    footer: {
        textAlign: "center",
        padding: "30px 20px",
        borderTop: "1px solid #e5e7eb",
        backgroundColor: "white"
    },

    footerMain: {
        margin: 0,
        color: "#334155",
        fontWeight: "700",
        fontSize: "14px"
    },

    footerSub: {
        margin: "6px 0 0",
        color: "#94a3b8",
        fontSize: "12px"
    }
};

export default Jobs;