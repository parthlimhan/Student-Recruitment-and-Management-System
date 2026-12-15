
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function Dashboard() {
    const navigate = useNavigate();
    const location = useLocation();

    const [student, setStudent] = useState(null);
    const [educations, setEducations] = useState([]);
    const [certifications, setCertifications] = useState([]);
    const [projects, setProjects] = useState([]);
    const [experiences, setExperiences] = useState([]);
    const [applications, setApplications] = useState([]);
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loggedInStudent = JSON.parse(
        localStorage.getItem("student") || "null"
    );

    // PROFILE COMPLETION CALCULATION
    const calculateProfileCompletion = () => {
        if (!student) return 0;

        const fields = [
            student.firstName,
            student.lastName,
            student.email,
            student.contactNumber,
            student.dateOfBirth,
            student.currentLocation,
            student.technicalSkills,
            student.softSkills,
            student.hobbies,
            student.interests,
            student.preferredJobRole
        ];

        const completedFields = fields.filter((field) => {
            if (Array.isArray(field)) {
                return field.length > 0;
            }

            if (typeof field === "string") {
                return field.trim() !== "";
            }

            return field !== null &&
                field !== undefined &&
                field !== "";
        }).length;

        return Math.round(
            (completedFields / fields.length) * 100
        );
    };

    // LOAD DASHBOARD WHEN COMPONENT OPENS
    // LOAD DASHBOARD WHEN COMPONENT OPENS OR PROFILE IS UPDATED
useEffect(() => {
    const loggedInStudent = JSON.parse(
        localStorage.getItem("student") || "null"
    );

    if (!loggedInStudent) {
        navigate("/", { replace: true });
        return;
    }

    loadDashboardData(loggedInStudent.studentId);

}, [location.key]);

    // LOAD DASHBOARD DATA
    const loadDashboardData = async (studentId) => {
        try {
            setLoading(true);
            setError("");

            const [
                studentResponse,
                educationResponse,
                certificationResponse,
                projectResponse,
                experienceResponse,
                applicationResponse
            ] = await Promise.all([
                axios.get(`http://localhost:8081/students/${studentId}`),
                axios.get(`http://localhost:8081/students/${studentId}/educations`),
                axios.get(`http://localhost:8081/students/${studentId}/certifications`),
                axios.get(`http://localhost:8081/students/${studentId}/projects`),
                axios.get(`http://localhost:8081/students/${studentId}/experiences`),
                axios.get(`http://localhost:8081/applications/student/${studentId}`)
            ]);

            setStudent(studentResponse.data);

            setEducations(
                Array.isArray(educationResponse.data)
                    ? educationResponse.data
                    : []
            );

            setCertifications(
                Array.isArray(certificationResponse.data)
                    ? certificationResponse.data
                    : []
            );

            setProjects(
                Array.isArray(projectResponse.data)
                    ? projectResponse.data
                    : []
            );

            setExperiences(
                Array.isArray(experienceResponse.data)
                    ? experienceResponse.data
                    : []
            );

            const applicationList = Array.isArray(applicationResponse.data)
                ? applicationResponse.data
                : [];

            setApplications(applicationList);

            // LOAD INTERVIEWS FOR EACH APPLICATION
            const interviewResults = await Promise.all(
                applicationList.map(async (application) => {
                    try {
                        const response = await axios.get(
                            `http://localhost:8081/interviews/application/${application.applicationId}`
                        );

                        return Array.isArray(response.data)
                            ? response.data
                            : [];
                    } catch (err) {
                        console.error(
                            `Error loading interviews for application ${application.applicationId}:`,
                            err.response?.data || err.message
                        );

                        return [];
                    }
                })
            );

            setInterviews(interviewResults.flat());
        } catch (err) {
            console.error(
                "Error loading dashboard:",
                err.response?.data || err.message
            );

            setError(
                "Unable to load dashboard data. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("student");
        navigate("/");
    };

    // DISPLAY EMPTY VALUES
    const displayValue = (value) => {
        if (
            value === null ||
            value === undefined ||
            value === ""
        ) {
            return "Not Provided";
        }

        return value;
    };

    // NORMALIZE APPLICATION STATUS
    const getApplicationStatus = (application) => {
        return String(
            application.status ||
            application.applicationStatus ||
            "PENDING"
        ).trim().toUpperCase();
    };

    // APPLICATION STATISTICS
    const totalApplications = applications.length;

    const pendingApplications = applications.filter((app) =>
        ["PENDING", "APPLIED", "UNDER_REVIEW"].includes(
            getApplicationStatus(app)
        )
    ).length;

    const shortlistedApplications = applications.filter(
        (app) => getApplicationStatus(app) === "SHORTLISTED"
    ).length;

    const rejectedApplications = applications.filter(
        (app) => getApplicationStatus(app) === "REJECTED"
    ).length;

    // SORT APPLICATIONS BY DATE, NEWEST FIRST
    const recentApplications = [...applications]
        .sort((a, b) => {
            const dateA = a.appliedAt
                ? new Date(a.appliedAt).getTime()
                : 0;

            const dateB = b.appliedAt
                ? new Date(b.appliedAt).getTime()
                : 0;

            return dateB - dateA;
        })
        .slice(0, 5);

    // APPLICATION STATUS COLORS
    const getApplicationStatusStyle = (status) => {
        const normalizedStatus = String(status || "").toUpperCase();

        if (normalizedStatus === "SHORTLISTED") {
            return {
                backgroundColor: "#dcfce7",
                color: "#166534"
            };
        }

        if (normalizedStatus === "REJECTED") {
            return {
                backgroundColor: "#fee2e2",
                color: "#991b1b"
            };
        }

        return {
            backgroundColor: "#fef3c7",
            color: "#92400e"
        };
    };

    // COMMON STYLES
    const sectionStyle = {
        backgroundColor: "white",
        borderRadius: "16px",
        padding: "28px",
        marginBottom: "25px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.06)"
    };

    const itemStyle = {
        border: "1px solid #e2e8f0",
        borderRadius: "12px",
        padding: "22px",
        marginBottom: "15px",
        backgroundColor: "#f8fafc"
    };

    const gridStyle = {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "12px"
    };

    const buttonStyle = {
        padding: "10px 18px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        color: "white",
        fontWeight: "bold"
    };

    const emptyStyle = {
        padding: "25px",
        textAlign: "center",
        color: "#64748b",
        backgroundColor: "#f8fafc",
        borderRadius: "10px"
    };

    const profileCompletion = calculateProfileCompletion();

    // LOADING SCREEN
    if (loading) {
        return (
            <div style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg, #eff6ff, #f8fafc)",
                fontFamily: "Arial, sans-serif"
            }}>
                <div style={{
                    backgroundColor: "white",
                    padding: "40px",
                    borderRadius: "16px",
                    textAlign: "center",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
                }}>
                    <div style={{ fontSize: "40px" }}>⏳</div>
                    <h2>Loading Dashboard...</h2>
                    <p style={{ color: "#64748b" }}>
                        Please wait while we load your profile.
                    </p>
                </div>
            </div>
        );
    }

    // ERROR SCREEN
    if (error) {
        return (
            <div style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#f8fafc",
                fontFamily: "Arial, sans-serif"
            }}>
                <div style={{
                    backgroundColor: "white",
                    padding: "40px",
                    borderRadius: "16px",
                    textAlign: "center",
                    maxWidth: "450px"
                }}>
                    <div style={{ fontSize: "45px" }}>⚠️</div>
                    <h2>Student Dashboard</h2>
                    <p style={{ color: "#dc2626" }}>{error}</p>

                    <button
                        onClick={() =>
                            loadDashboardData(loggedInStudent.studentId)
                        }
                        style={{
                            ...buttonStyle,
                            backgroundColor: "#2563eb"
                        }}
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)",
            fontFamily: "Arial, sans-serif",
            color: "#1e293b"
        }}>
            {/* HEADER */}
            <header style={{
                background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
                color: "white",
                padding: "22px 40px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "15px",
                boxShadow: "0 4px 15px rgba(37,99,235,0.25)"
            }}>
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px"
                }}>
                    <div style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "12px",
                        backgroundColor: "rgba(255,255,255,0.18)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontSize: "25px"
                    }}>
                        🎓
                    </div>

                    <div>
                        <h1 style={{ margin: 0, fontSize: "26px" }}>
                            Student Dashboard
                        </h1>
                        <p style={{
                            margin: "4px 0 0",
                            color: "#dbeafe",
                            fontSize: "14px"
                        }}>
                            Student Recruitment and Management System
                        </p>
                    </div>
                </div>

                <div style={{
                    display: "flex",
                    gap: "10px",
                    flexWrap: "wrap"
                }}>
                    <button
                        onClick={() => navigate("/edit-profile")}
                        style={{
                            ...buttonStyle,
                            backgroundColor: "rgba(255,255,255,0.15)",
                            border: "1px solid rgba(255,255,255,0.3)"
                        }}
                    >
                        ✏️ Edit Profile
                    </button>

                    <button
                        onClick={() => navigate("/job")}
                        style={{
                            ...buttonStyle,
                            backgroundColor: "#16a34a"
                        }}
                    >
                        💼 Jobs
                    </button>

                    <button
                        onClick={() => navigate("/interviews")}
                        style={{
                            ...buttonStyle,
                            backgroundColor: "#7c3aed"
                        }}
                    >
                        📅 Interviews
                    </button>

                    <button
                        onClick={handleLogout}
                        style={{
                            ...buttonStyle,
                            backgroundColor: "#dc2626"
                        }}
                    >
                        🚪 Logout
                    </button>
                </div>
            </header>

            <main style={{
                maxWidth: "1150px",
                margin: "35px auto",
                padding: "0 20px"
            }}>
                {/* WELCOME CARD */}
                <section style={{
                    background: "linear-gradient(135deg, #ffffff, #eff6ff)",
                    borderRadius: "18px",
                    padding: "30px",
                    marginBottom: "25px",
                    border: "1px solid #dbeafe",
                    boxShadow: "0 8px 25px rgba(37,99,235,0.08)"
                }}>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "20px"
                    }}>
                        <div>
                            <p style={{
                                color: "#2563eb",
                                fontWeight: "bold"
                            }}>
                                STUDENT PORTAL
                            </p>

                            <h2 style={{
                                margin: 0,
                                fontSize: "30px",
                                color: "#0f172a"
                            }}>
                                Welcome, {displayValue(student?.firstName)} 👋
                            </h2>

                            <p style={{ color: "#64748b" }}>
                                Manage your profile, explore jobs, and track your applications.
                            </p>
                        </div>

                        <div style={{
                            backgroundColor: "white",
                            borderRadius: "14px",
                            padding: "20px 28px",
                            textAlign: "center",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.06)"
                        }}>
                            <div style={{
                                fontSize: "28px",
                                fontWeight: "bold",
                                color: "#2563eb"
                            }}>
                                {totalApplications}
                            </div>

                            <div style={{
                                color: "#64748b",
                                fontSize: "14px"
                            }}>
                                Applications
                            </div>
                        </div>
                    </div>
                </section>

                {/* STEP 4: PROFILE COMPLETION */}
                <section style={sectionStyle}>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "15px"
                    }}>
                        <div>
                            <h2 style={{ margin: "0 0 8px" }}>
                                👤 Profile Completion
                            </h2>

                            <p style={{
                                color: "#64748b",
                                margin: 0
                            }}>
                                Complete your profile to help recruiters learn more about you.
                            </p>
                        </div>

                        <div style={{
                            fontSize: "28px",
                            fontWeight: "bold",
                            color: "#2563eb"
                        }}>
                            {profileCompletion}%
                        </div>
                    </div>

                    <div
                        role="progressbar"
                        aria-valuenow={profileCompletion}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="Profile completion"
                        style={{
                            width: "100%",
                            height: "12px",
                            backgroundColor: "#e2e8f0",
                            borderRadius: "20px",
                            overflow: "hidden",
                            marginTop: "20px"
                        }}
                    >
                        <div style={{
                            width: `${profileCompletion}%`,
                            height: "100%",
                            backgroundColor:
                                profileCompletion === 100
                                    ? "#16a34a"
                                    : "#2563eb",
                            borderRadius: "20px",
                            transition: "width 0.4s ease"
                        }} />
                    </div>

                    <p style={{
                        color: "#64748b",
                        fontSize: "14px",
                        marginBottom: 0
                    }}>
                        {profileCompletion === 100
                            ? "Excellent! All tracked profile fields are complete."
                            : "Add your missing details to complete your profile."}
                    </p>

                    {profileCompletion < 100 && (
                        <button
                            onClick={() => navigate("/edit-profile")}
                            style={{
                                ...buttonStyle,
                                backgroundColor: "#2563eb",
                                marginTop: "15px"
                            }}
                        >
                            ✏️ Complete My Profile
                        </button>
                    )}
                </section>

                {/* APPLICATION STATISTICS */}
                <section style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "16px",
                    marginBottom: "25px"
                }}>
                    {[
                        {
                            title: "Total Applications",
                            count: totalApplications,
                            icon: "📄",
                            color: "#2563eb",
                            background: "#dbeafe"
                        },
                        {
                            title: "Pending",
                            count: pendingApplications,
                            icon: "⏳",
                            color: "#92400e",
                            background: "#fef3c7"
                        },
                        {
                            title: "Shortlisted",
                            count: shortlistedApplications,
                            icon: "✅",
                            color: "#166534",
                            background: "#dcfce7"
                        },
                        {
                            title: "Rejected",
                            count: rejectedApplications,
                            icon: "❌",
                            color: "#991b1b",
                            background: "#fee2e2"
                        }
                    ].map((item) => (
                        <div key={item.title} style={{
                            backgroundColor: "white",
                            borderRadius: "14px",
                            padding: "22px",
                            boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
                            borderLeft: `5px solid ${item.color}`
                        }}>
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "8px"
                            }}>
                                <span style={{ color: "#64748b" }}>
                                    {item.title}
                                </span>

                                <span style={{
                                    backgroundColor: item.background,
                                    padding: "8px",
                                    borderRadius: "10px",
                                    fontSize: "20px"
                                }}>
                                    {item.icon}
                                </span>
                            </div>

                            <div style={{
                                fontSize: "30px",
                                fontWeight: "bold",
                                color: item.color,
                                marginTop: "12px"
                            }}>
                                {item.count}
                            </div>
                        </div>
                    ))}
                </section>

                {/* PERSONAL INFORMATION */}
                <section style={sectionStyle}>
                    <h2>👤 Personal Information</h2>
                    <p style={{ color: "#64748b" }}>
                        Your basic student profile
                    </p>

                    <hr style={{
                        border: 0,
                        borderTop: "1px solid #e2e8f0"
                    }} />

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "16px"
                    }}>
                        {[
                            ["🆔 Registration No", student?.registrationNumber],
                            ["👤 First Name", student?.firstName],
                            ["👤 Last Name", student?.lastName],
                            ["📧 Email", student?.email],
                            ["📱 Contact", student?.contactNumber],
                            ["🎂 Date of Birth", student?.dateOfBirth],
                            ["📍 Current Location", student?.currentLocation],
                            ["💼 Experience", student?.experienceYears != null ? `${student.experienceYears} Years` : null],
                            ["💻 Technical Skills", student?.technicalSkills],
                            ["🤝 Soft Skills", student?.softSkills],
                            ["🎨 Hobbies", student?.hobbies],
                            ["⭐ Interests", student?.interests],
                            ["🎯 Preferred Job Role", student?.preferredJobRole],
                            ["📍 Preferred Job Location", student?.preferredJobLocation],
                            ["📊 Profile Percentage", `${profileCompletion}%`],
                            ["✅ Approval Status", student?.approvalStatus],
                            ["🔐 Account Status", student?.accountStatus]
                        ].map(([label, value], index) => (
                            <div key={index} style={{
                                padding: "16px",
                                borderRadius: "10px",
                                backgroundColor: "#f8fafc",
                                border: "1px solid #e2e8f0"
                            }}>
                                <div style={{
                                    fontSize: "13px",
                                    color: "#64748b",
                                    marginBottom: "6px"
                                }}>
                                    {label}
                                </div>

                                <div style={{
                                    fontWeight: "600",
                                    wordBreak: "break-word"
                                }}>
                                    {displayValue(value)}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* EDUCATION */}
                <section style={sectionStyle}>
                    <h2>🎓 Education</h2>
                    <hr style={{
                        border: 0,
                        borderTop: "1px solid #e2e8f0"
                    }} />

                    {educations.length === 0 ? (
                        <div style={emptyStyle}>
                            No education details added yet.
                        </div>
                    ) : educations.map((item, index) => (
                        <div key={item.educationId || index} style={itemStyle}>
                            <h3 style={{
                                marginTop: 0,
                                color: "#2563eb"
                            }}>
                                Education #{index + 1}
                            </h3>

                            <div style={gridStyle}>
                                <p>
                                    <strong>Qualification:</strong>{" "}
                                    {displayValue(
                                        item.qualification ||
                                        item.qualificationName ||
                                        item.qualificationType ||
                                        item.degree
                                    )}
                                </p>

                                <p>
                                    <strong>Institute:</strong>{" "}
                                    {displayValue(item.instituteName || item.institute)}
                                </p>

                                <p>
                                    <strong>Board / University:</strong>{" "}
                                    {displayValue(
                                        item.boardOrUniversity ||
                                        item.board ||
                                        item.university
                                    )}
                                </p>

                                <p>
                                    <strong>Passing Year:</strong>{" "}
                                    {displayValue(item.passingYear)}
                                </p>

                                <p>
                                    <strong>Percentage:</strong>{" "}
                                    {item.percentage != null && item.percentage !== ""
                                        ? `${item.percentage}%`
                                        : "Not Provided"}
                                </p>
                            </div>
                        </div>
                    ))}
                </section>

                {/* PROJECTS */}
                <section style={sectionStyle}>
                    <h2>🚀 Projects</h2>
                    <hr style={{
                        border: 0,
                        borderTop: "1px solid #e2e8f0"
                    }} />

                    {projects.length === 0 ? (
                        <div style={emptyStyle}>
                            No projects added yet.
                        </div>
                    ) : projects.map((item, index) => (
                        <div key={item.projectId || index} style={itemStyle}>
                            <h3 style={{
                                marginTop: 0,
                                color: "#2563eb"
                            }}>
                                {displayValue(item.projectTitle)}
                            </h3>

                            <p>
                                <strong>Description:</strong>{" "}
                                {displayValue(item.projectDescription)}
                            </p>

                            <p>
                                <strong>Technologies:</strong>{" "}
                                {displayValue(item.technologiesUsed)}
                            </p>

                            <p>
                                <strong>Project Link:</strong>{" "}
                                {item.projectLink ? (
                                    <a
                                        href={item.projectLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {item.projectLink}
                                    </a>
                                ) : "Not Provided"}
                            </p>
                        </div>
                    ))}
                </section>

                {/* CERTIFICATIONS */}
                <section style={sectionStyle}>
                    <h2>🏆 Certifications</h2>
                    <hr style={{
                        border: 0,
                        borderTop: "1px solid #e2e8f0"
                    }} />

                    {certifications.length === 0 ? (
                        <div style={emptyStyle}>
                            No certifications added yet.
                        </div>
                    ) : certifications.map((item, index) => (
                        <div key={item.certificationId || index} style={itemStyle}>
                            <h3 style={{
                                marginTop: 0,
                                color: "#2563eb"
                            }}>
                                {displayValue(item.certificationName)}
                            </h3>

                            <p>
                                <strong>Issuing Organization:</strong>{" "}
                                {displayValue(item.issuingOrganization)}
                            </p>

                            <p>
                                <strong>Issue Year:</strong>{" "}
                                {displayValue(item.issueYear)}
                            </p>

                            <p>
                                <strong>Credential ID:</strong>{" "}
                                {displayValue(item.credentialId)}
                            </p>

                            <p>
                                <strong>Credential URL:</strong>{" "}
                                {displayValue(item.credentialUrl)}
                            </p>
                        </div>
                    ))}
                </section>

                {/* WORK EXPERIENCE */}
                <section style={sectionStyle}>
                    <h2>💼 Work Experience</h2>
                    <hr style={{
                        border: 0,
                        borderTop: "1px solid #e2e8f0"
                    }} />

                    {experiences.length === 0 ? (
                        <div style={emptyStyle}>
                            No work experience added yet.
                        </div>
                    ) : experiences.map((item, index) => (
                        <div key={item.experienceId || index} style={itemStyle}>
                            <h3 style={{
                                marginTop: 0,
                                color: "#2563eb"
                            }}>
                                {displayValue(item.jobTitle)}
                            </h3>

                            <p>
                                <strong>Company:</strong>{" "}
                                {displayValue(item.companyName)}
                            </p>

                            <p>
                                <strong>Employment Type:</strong>{" "}
                                {displayValue(item.employmentType)}
                            </p>

                            <p>
                                <strong>Start Year:</strong>{" "}
                                {displayValue(item.startYear)}
                            </p>

                            <p>
                                <strong>End Year:</strong>{" "}
                                {displayValue(item.endYear)}
                            </p>

                            <p>
                                <strong>Description:</strong>{" "}
                                {displayValue(item.jobDescription)}
                            </p>
                        </div>
                    ))}
                </section>

                {/* MY INTERVIEWS */}
                <section style={sectionStyle}>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "10px"
                    }}>
                        <div>
                            <h2 style={{ marginBottom: "5px" }}>
                                📅 My Interviews
                            </h2>

                            <p style={{
                                color: "#64748b",
                                marginTop: 0
                            }}>
                                View your scheduled interviews and meeting details.
                            </p>
                        </div>

                        <div style={{
                            backgroundColor: "#ede9fe",
                            color: "#6d28d9",
                            padding: "8px 14px",
                            borderRadius: "20px",
                            fontWeight: "bold"
                        }}>
                            {interviews.length} Interview{interviews.length !== 1 ? "s" : ""}
                        </div>
                    </div>

                    <hr style={{
                        border: 0,
                        borderTop: "1px solid #e2e8f0"
                    }} />

                    {interviews.length === 0 ? (
                        <div style={emptyStyle}>
                            <div style={{ fontSize: "42px" }}>🗓️</div>
                            <h3 style={{ color: "#1e293b" }}>
                                No Interviews Scheduled
                            </h3>

                            <p>
                                Interview details will appear here when an interview is
                                scheduled for one of your applications.
                            </p>

                            <button
                                onClick={() => navigate("/interviews")}
                                style={{
                                    ...buttonStyle,
                                    backgroundColor: "#7c3aed"
                                }}
                            >
                                View Interviews
                            </button>
                        </div>
                    ) : interviews.map((item, index) => {
                        const interviewDate =
                            item.interviewDateTime ||
                            item.scheduledDateTime ||
                            item.interviewDate ||
                            item.dateTime ||
                            item.date;

                        const interviewMode =
                            item.mode ||
                            item.interviewMode ||
                            item.interviewType;

                        const meetingLink =
                            item.meetingLink ||
                            item.meetingUrl ||
                            item.meetingURL;

                        const status = String(
                            item.status || "Not Provided"
                        ).toUpperCase();

                        const statusStyle = status === "COMPLETED"
                            ? {
                                backgroundColor: "#dcfce7",
                                color: "#166534"
                            }
                            : status === "CANCELLED"
                                ? {
                                    backgroundColor: "#fee2e2",
                                    color: "#991b1b"
                                }
                                : {
                                    backgroundColor: "#fef3c7",
                                    color: "#92400e"
                                };

                        return (
                            <div
                                key={item.interviewId || index}
                                style={itemStyle}
                            >
                                <div style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                    gap: "10px"
                                }}>
                                    <h3 style={{
                                        margin: 0,
                                        color: "#6d28d9"
                                    }}>
                                        Interview #{item.interviewId || index + 1}
                                    </h3>

                                    <span style={{
                                        ...statusStyle,
                                        padding: "7px 14px",
                                        borderRadius: "20px",
                                        fontSize: "13px",
                                        fontWeight: "bold"
                                    }}>
                                        {status.replace(/_/g, " ")}
                                    </span>
                                </div>

                                <hr style={{
                                    border: 0,
                                    borderTop: "1px solid #e2e8f0",
                                    margin: "15px 0"
                                }} />

                                <div style={gridStyle}>
                                    <p>
                                        <strong>Date and Time:</strong>{" "}
                                        {interviewDate &&
                                        !Number.isNaN(new Date(interviewDate).getTime())
                                            ? new Date(interviewDate).toLocaleString()
                                            : "Not Provided"}
                                    </p>

                                    <p>
                                        <strong>Interview Mode:</strong>{" "}
                                        {displayValue(interviewMode)}
                                    </p>

                                    {item.applicationId != null && (
                                        <p>
                                            <strong>Application ID:</strong>{" "}
                                            {item.applicationId}
                                        </p>
                                    )}
                                </div>

                                <div style={{
                                    marginTop: "8px",
                                    padding: "15px",
                                    backgroundColor: "white",
                                    borderRadius: "10px",
                                    border: "1px solid #e2e8f0"
                                }}>
                                    <strong>Notes</strong>

                                    <p style={{
                                        marginBottom: 0,
                                        color: "#475569",
                                        lineHeight: "1.6"
                                    }}>
                                        {displayValue(item.notes)}
                                    </p>
                                </div>

                                {meetingLink && (
                                    <p style={{
                                        marginBottom: 0,
                                        marginTop: "15px"
                                    }}>
                                        <strong>Meeting Link: </strong>

                                        <a
                                            href={meetingLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                color: "#2563eb",
                                                fontWeight: "bold",
                                                wordBreak: "break-word"
                                            }}
                                        >
                                            Join Interview
                                        </a>
                                    </p>
                                )}
                            </div>
                        );
                    })}

                    <button
                        onClick={() => navigate("/interviews")}
                        style={{
                            ...buttonStyle,
                            backgroundColor: "#7c3aed",
                            marginTop: "10px"
                        }}
                    >
                        Manage Interviews
                    </button>
                </section>

                {/* RECENT APPLICATIONS */}
                <section style={sectionStyle}>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "10px"
                    }}>
                        <div>
                            <h2 style={{ marginBottom: "5px" }}>
                                📄 Recent Applications
                            </h2>

                            <p style={{
                                color: "#64748b",
                                marginTop: 0
                            }}>
                                Your five most recent job applications.
                            </p>
                        </div>

                        <div style={{
                            backgroundColor: "#dbeafe",
                            color: "#1d4ed8",
                            padding: "8px 14px",
                            borderRadius: "20px",
                            fontWeight: "bold"
                        }}>
                            {totalApplications} Total
                        </div>
                    </div>

                    <hr style={{
                        border: 0,
                        borderTop: "1px solid #e2e8f0"
                    }} />

                    {recentApplications.length === 0 ? (
                        <div style={emptyStyle}>
                            <div style={{ fontSize: "45px" }}>📭</div>
                            <h3>No Applications Yet</h3>
                            <p>
                                Browse available jobs and apply to see them here.
                            </p>

                            <button
                                onClick={() => navigate("/job")}
                                style={{
                                    ...buttonStyle,
                                    backgroundColor: "#2563eb"
                                }}
                            >
                                Browse Jobs
                            </button>
                        </div>
                    ) : recentApplications.map((item, index) => {
                        const status = getApplicationStatus(item);

                        const jobTitle =
                            item.jobTitle ||
                            item.jobRole ||
                            item.job?.jobTitle ||
                            item.job?.title ||
                            item.positionTitle;

                        return (
                            <div
                                key={item.applicationId || index}
                                style={itemStyle}
                            >
                                <div style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                    gap: "10px"
                                }}>
                                    <div>
                                        <h3 style={{
                                            margin: 0,
                                            color: "#1d4ed8"
                                        }}>
                                            {displayValue(item.companyName)}
                                        </h3>

                                        {jobTitle && (
                                            <p style={{
                                                margin: "7px 0",
                                                fontWeight: "bold",
                                                color: "#334155"
                                            }}>
                                                Job Title: {jobTitle}
                                            </p>
                                        )}

                                        <p style={{
                                            margin: "5px 0",
                                            color: "#64748b"
                                        }}>
                                            Job Code: {displayValue(item.jobCode)}
                                        </p>
                                    </div>

                                    <span style={{
                                        ...getApplicationStatusStyle(status),
                                        padding: "7px 14px",
                                        borderRadius: "20px",
                                        fontSize: "13px",
                                        fontWeight: "bold"
                                    }}>
                                        {status.replace(/_/g, " ")}
                                    </span>
                                </div>

                                <hr style={{
                                    border: 0,
                                    borderTop: "1px solid #e2e8f0",
                                    margin: "15px 0"
                                }} />

                                <div style={gridStyle}>
                                    <p>
                                        <strong>Applied At:</strong>{" "}
                                        {item.appliedAt &&
                                        !Number.isNaN(new Date(item.appliedAt).getTime())
                                            ? new Date(item.appliedAt).toLocaleString()
                                            : "Not Provided"}
                                    </p>

                                    <p>
                                        <strong>Relevant Experience:</strong>{" "}
                                        {item.experienced ? "Yes" : "No"}
                                    </p>

                                    <p>
                                        <strong>Ready to Relocate:</strong>{" "}
                                        {item.readyToRelocate ? "Yes" : "No"}
                                    </p>
                                </div>

                                {item.workedOn && (
                                    <div style={{
                                        marginTop: "10px",
                                        padding: "15px",
                                        backgroundColor: "white",
                                        borderRadius: "10px",
                                        border: "1px solid #e2e8f0"
                                    }}>
                                        <strong>Worked On</strong>

                                        <p style={{
                                            marginBottom: 0,
                                            color: "#475569",
                                            lineHeight: "1.6"
                                        }}>
                                            {item.workedOn}
                                        </p>
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    <button
                        onClick={() => navigate("/my-applications")}
                        style={{
                            ...buttonStyle,
                            backgroundColor: "#2563eb",
                            marginTop: "10px"
                        }}
                    >
                        View All Applications
                    </button>
                </section>

                {/* QUICK ACTIONS */}
                <section style={{
                    marginTop: "30px",
                    marginBottom: "30px"
                }}>
                    <h2 style={{
                        textAlign: "center",
                        marginBottom: "20px"
                    }}>
                        Quick Actions
                    </h2>

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: "15px"
                    }}>
                        <button
                            onClick={() => navigate("/edit-profile")}
                            style={{
                                ...buttonStyle,
                                padding: "20px",
                                backgroundColor: "#2563eb",
                                fontSize: "15px"
                            }}
                        >
                            ✏️<br />Edit Profile
                        </button>

                        <button
                            onClick={() => navigate("/job")}
                            style={{
                                ...buttonStyle,
                                padding: "20px",
                                backgroundColor: "#16a34a",
                                fontSize: "15px"
                            }}
                        >
                            💼<br />Browse Jobs
                        </button>

                        <button
                            onClick={() => navigate("/my-applications")}
                            style={{
                                ...buttonStyle,
                                padding: "20px",
                                backgroundColor: "#2563eb",
                                fontSize: "15px"
                            }}
                        >
                            📄<br />My Applications
                        </button>

                        <button
                            onClick={() => navigate("/interviews")}
                            style={{
                                ...buttonStyle,
                                padding: "20px",
                                backgroundColor: "#7c3aed",
                                fontSize: "15px"
                            }}
                        >
                            📅<br />Interviews
                        </button>

                        <button
                            onClick={handleLogout}
                            style={{
                                ...buttonStyle,
                                padding: "20px",
                                backgroundColor: "#dc2626",
                                fontSize: "15px"
                            }}
                        >
                            🚪<br />Logout
                        </button>
                    </div>
                </section>
            </main>

            {/* FOOTER */}
            <footer style={{
                textAlign: "center",
                padding: "25px",
                color: "#64748b",
                fontSize: "14px"
            }}>
                Student Recruitment and Management System
                <br />
                <span style={{ fontSize: "12px" }}>
                    Student Portal
                </span>
            </footer>
        </div>
    );
}

export default Dashboard;
