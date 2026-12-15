
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8081";

function ApplyJob() {
    const location = useLocation();
    const navigate = useNavigate();
    const job = location.state?.job;

    const loggedInStudent = (() => {
        try {
            return JSON.parse(localStorage.getItem("student"));
        } catch {
            return null;
        }
    })();

    const [experienced, setExperienced] = useState(false);
    const [readyToRelocate, setReadyToRelocate] = useState(false);
    const [workedOn, setWorkedOn] = useState("");
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleResumeChange = (e) => {
        const file = e.target.files?.[0];
        setError("");

        if (!file) {
            setResume(null);
            return;
        }

        const fileName = file.name.toLowerCase();
        const validExtension =
            fileName.endsWith(".pdf") ||
            fileName.endsWith(".doc") ||
            fileName.endsWith(".docx");

        if (!validExtension) {
            setError("Only PDF, DOC and DOCX resume files are allowed.");
            e.target.value = "";
            setResume(null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Resume file size must be less than 5 MB.");
            e.target.value = "";
            setResume(null);
            return;
        }

        setResume(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log("STEP 1: Submit button clicked");

        if (loading) {
            console.log("Submission already in progress.");
            return;
        }

        setError("");
        setSuccess("");

        console.log("STEP 2: Checking form data");
        console.log("Logged-in student:", loggedInStudent);
        console.log("Selected job:", job);
        console.log("Selected resume:", resume);

        const studentId = loggedInStudent?.studentId;
        const jobId = job?.jobId;

        if (studentId === null || studentId === undefined || studentId === "") {
            setError("Student ID not found. Please log in again.");
            return;
        }

        if (jobId === null || jobId === undefined || jobId === "") {
            setError("Job ID not found. Return to Jobs and select a job again.");
            return;
        }

        if (!resume) {
            setError("Please upload your resume before submitting.");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("studentId", String(studentId));
            formData.append("jobId", String(jobId));
            formData.append("experienced", String(experienced));
            formData.append("readyToRelocate", String(readyToRelocate));
            formData.append("workedOn", workedOn);
            formData.append("resume", resume);

            console.log("STEP 3: Sending application POST request", {
                url: `${API_URL}/applications`,
                studentId,
                jobId,
                resumeName: resume.name,
                resumeSize: resume.size
            });

            // Do not manually set Content-Type for FormData.
            // Axios/browser will add the multipart boundary.
            const response = await axios.post(
                `${API_URL}/applications`,
                formData,
                { timeout: 30000 }
            );

            console.log("STEP 4: Backend response received", {
                status: response.status,
                data: response.data
            });

            if (response.status >= 200 && response.status < 300) {
                setSuccess("Application submitted successfully!");

                // Refresh the dashboard after the server confirms submission.
                navigate("/dashboard", {
                    replace: true,
                    state: {
                        refreshApplications: true,
                        submittedApplication: response.data
                    }
                });
            } else {
                setError(
                    `The server returned status ${response.status}. Please verify your application.`
                );
            }
        } catch (err) {
            const status = err.response?.status;
            const serverData = err.response?.data;

            console.error("STEP 5: Application submission failed", {
                status,
                data: serverData,
                message: err.message,
                url: err.config?.url
            });

            let message = "Unable to submit the application.";

            if (status === 400) {
                message =
                    typeof serverData === "string"
                        ? serverData
                        : serverData?.message ||
                          "Invalid application details. Check the backend error.";
            } else if (status === 401) {
                message =
                    "HTTP 401: Spring Security rejected the request. Check SecurityConfig.java and restart the backend.";
            } else if (status === 403) {
                message =
                    "HTTP 403: The server denied the request. Check Spring Security and CSRF configuration.";
            } else if (status === 404) {
                message =
                    "HTTP 404: The /applications endpoint was not found. Check JobApplicationController.";
            } else if (status >= 500) {
                message =
                    typeof serverData === "string"
                        ? serverData
                        : serverData?.message ||
                          "The backend encountered an error. Check the Spring Boot Console.";
            } else if (
                err.code === "ECONNABORTED"
            ) {
                message =
                    "The request timed out. Check whether the backend is still processing the application.";
            } else if (!err.response) {
                message =
                    "Cannot connect to the backend. Make sure Spring Boot is running on port 8081 and CORS is configured.";
            } else if (typeof serverData === "string" && serverData.trim()) {
                message = serverData;
            } else if (serverData?.message) {
                message = serverData.message;
            }

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    if (!loggedInStudent) {
        return (
            <div style={pageStyle}>
                <div style={containerStyle}>
                    <div style={emptyCardStyle}>
                        <h2>Please log in</h2>
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            style={primaryButtonStyle}
                        >
                            Go to Login
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!job) {
        return (
            <div style={pageStyle}>
                <header style={headerStyle}>
                    <div>
                        <h1 style={headerTitleStyle}>Apply for Job</h1>
                        <p style={headerSubtitleStyle}>
                            Student Recruitment and Management System
                        </p>
                    </div>
                </header>

                <main style={containerStyle}>
                    <div style={emptyCardStyle}>
                        <div style={emptyIconStyle}>⚠️</div>
                        <h2>Job Information Not Found</h2>
                        <p style={mutedTextStyle}>
                            Return to the jobs page and select a job again.
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate("/job")}
                            style={primaryButtonStyle}
                        >
                            Back to Jobs
                        </button>
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div style={pageStyle}>
            <header style={headerStyle}>
                <div>
                    <h1 style={headerTitleStyle}>Apply for Job</h1>
                    <p style={headerSubtitleStyle}>
                        Student Recruitment and Management System
                    </p>
                </div>

                <div style={headerButtonsStyle}>
                    <button
                        type="button"
                        onClick={() => navigate("/dashboard")}
                        style={headerSecondaryButtonStyle}
                    >
                        Dashboard
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/job")}
                        style={headerPrimaryButtonStyle}
                    >
                        ← Back to Jobs
                    </button>
                </div>
            </header>

            <main style={containerStyle}>
                <div style={introCardStyle}>
                    <div>
                        <div style={smallLabelStyle}>JOB APPLICATION</div>
                        <h2 style={introTitleStyle}>
                            Submit Your Application
                        </h2>
                        <p style={introTextStyle}>
                            Complete the application details below and upload
                            your latest resume.
                        </p>
                    </div>
                    <div style={applicationBadgeStyle}>📝 Apply Now</div>
                </div>

                <section style={cardStyle}>
                    <div style={sectionHeaderStyle}>
                        <div style={sectionIconStyle}>💼</div>
                        <div>
                            <h2 style={sectionTitleStyle}>Job Details</h2>
                            <p style={sectionSubtitleStyle}>
                                Review the position before applying
                            </p>
                        </div>
                    </div>

                    <div style={jobMainInfoStyle}>
                        <div>
                            <div style={companyLabelStyle}>
                                {job.companyName || "Company"}
                            </div>
                            <h2 style={jobRoleStyle}>
                                {job.role || "Job Role"}
                            </h2>
                        </div>
                        <span style={statusBadgeStyle}>
                            {job.status || "ACTIVE"}
                        </span>
                    </div>

                    <div style={dividerStyle} />

                    <div style={detailsGridStyle}>
                        <InfoItem icon="🔖" label="Job Code" value={job.jobCode} />
                        <InfoItem icon="📍" label="Location" value={job.location} />
                        <InfoItem icon="👥" label="Vacancy" value={job.vacancy} />
                        <InfoItem icon="💰" label="Package" value={job.packageAmount} />
                        <InfoItem icon="🏭" label="Industry" value={job.industryType} />
                        <InfoItem icon="🏢" label="Department" value={job.department} />
                        <InfoItem icon="🕐" label="Employment Type" value={job.employmentType} />
                        <InfoItem
                            icon="⭐"
                            label="Minimum Experience"
                            value={
                                job.minimumExperience != null
                                    ? `${job.minimumExperience} Years`
                                    : "0 Years"
                            }
                        />
                    </div>

                    <JobSection title="Job Description">
                        {job.jobDescription || "No job description provided."}
                    </JobSection>

                    <JobSection title="Required Skills">
                        {job.requiredSkills ||
                            job.mustHaveSkills ||
                            "Not Provided"}
                    </JobSection>

                    <JobSection title="Good To Have Skills">
                        {job.goodToHaveSkills || "Not Provided"}
                    </JobSection>

                    <JobSection title="Key Responsibilities">
                        {job.keyResponsibilities || "Not Provided"}
                    </JobSection>
                </section>

                <form onSubmit={handleSubmit} style={cardStyle}>
                    <div style={sectionHeaderStyle}>
                        <div style={sectionIconStyle}>📋</div>
                        <div>
                            <h2 style={sectionTitleStyle}>Application Details</h2>
                            <p style={sectionSubtitleStyle}>
                                Tell the employer a little about yourself
                            </p>
                        </div>
                    </div>

                    <div style={dividerStyle} />

                    <FormSection
                        title="Do you have relevant experience?"
                        helper="Select whether your previous experience is relevant to this position."
                    >
                        <div style={optionGridStyle}>
                            <OptionButton
                                selected={experienced}
                                onClick={() => setExperienced(true)}
                                title="Yes"
                                description="I have relevant experience"
                            />
                            <OptionButton
                                selected={!experienced}
                                onClick={() => setExperienced(false)}
                                title="No"
                                description="I don't have relevant experience"
                            />
                        </div>
                    </FormSection>

                    <FormSection
                        title="Are you ready to relocate?"
                        helper="Let the employer know whether you are willing to relocate."
                    >
                        <div style={optionGridStyle}>
                            <OptionButton
                                selected={readyToRelocate}
                                onClick={() => setReadyToRelocate(true)}
                                title="Yes"
                                description="I am willing to relocate"
                            />
                            <OptionButton
                                selected={!readyToRelocate}
                                onClick={() => setReadyToRelocate(false)}
                                title="No"
                                description="I prefer my current location"
                            />
                        </div>
                    </FormSection>

                    <FormSection
                        title="What have you worked on?"
                        helper="Describe your projects, technologies, previous work or anything relevant."
                    >
                        <textarea
                            value={workedOn}
                            onChange={(e) => setWorkedOn(e.target.value)}
                            placeholder="Example: React.js, Spring Boot, MySQL and REST APIs..."
                            rows={7}
                            style={textareaStyle}
                        />
                        <div style={characterHintStyle}>
                            Mention your most relevant skills, projects and experience.
                        </div>
                    </FormSection>

                    <FormSection
                        title="Upload Resume"
                        helper="PDF, DOC or DOCX. Maximum file size: 5 MB."
                    >
                        <label style={uploadBoxStyle}>
                            <div style={uploadIconStyle}>📄</div>
                            <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                                <div style={fileNameStyle}>
                                    {resume ? resume.name : "Choose your resume"}
                                </div>
                                <div style={fileHelpStyle}>
                                    PDF, DOC or DOCX · Max 5 MB
                                </div>
                            </div>
                            <div style={browseButtonStyle}>Browse</div>
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleResumeChange}
                                style={{ display: "none" }}
                            />
                        </label>

                        {resume && (
                            <div style={selectedFileStyle}>
                                <span>✓</span>
                                <span>
                                    Resume selected: <strong>{resume.name}</strong>
                                </span>
                            </div>
                        )}
                    </FormSection>

                    {error && (
                        <div style={errorStyle} role="alert">
                            <span style={messageIconStyle}>⚠</span>
                            <div>
                                <strong>Application Error</strong>
                                <div>{error}</div>
                            </div>
                        </div>
                    )}

                    {success && (
                        <div style={successStyle} role="status">
                            <span style={messageIconStyle}>✓</span>
                            <div>
                                <strong>Application Submitted</strong>
                                <div>{success}</div>
                            </div>
                        </div>
                    )}

                    <div style={submitAreaStyle}>
                        <button
                            type="button"
                            onClick={() => navigate("/job")}
                            style={cancelButtonStyle}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            style={
                                loading
                                    ? disabledSubmitButtonStyle
                                    : submitButtonStyle
                            }
                        >
                            {loading ? "Submitting..." : "✓ Submit Application"}
                        </button>
                    </div>

                    <p style={privacyTextStyle}>
                        🔒 Your application information will be submitted to
                        the recruitment system.
                    </p>
                </form>
            </main>
        </div>
    );
}

function InfoItem({ icon, label, value }) {
    return (
        <div style={infoItemStyle}>
            <div style={infoIconStyle}>{icon}</div>
            <div>
                <div style={infoLabelStyle}>{label}</div>
                <div style={infoValueStyle}>
                    {value !== null && value !== undefined && value !== ""
                        ? value
                        : "Not Provided"}
                </div>
            </div>
        </div>
    );
}

function JobSection({ title, children }) {
    return (
        <div style={jobSectionStyle}>
            <h3 style={jobSectionTitleStyle}>{title}</h3>
            <p style={descriptionStyle}>{children}</p>
        </div>
    );
}

function FormSection({ title, helper, children }) {
    return (
        <div style={formSectionStyle}>
            <label style={formLabelStyle}>{title}</label>
            <p style={helperTextStyle}>{helper}</p>
            {children}
        </div>
    );
}

function OptionButton({ selected, onClick, title, description }) {
    return (
        <button
            type="button"
            onClick={onClick}
            style={selected ? selectedOptionStyle : optionStyle}
            aria-pressed={selected}
        >
            <span style={optionIconStyle}>{selected ? "✓" : "○"}</span>
            <span>
                <strong>{title}</strong>
                <small style={optionDescriptionStyle}>{description}</small>
            </span>
        </button>
    );
}

const pageStyle = {
    minHeight: "100vh",
    backgroundColor: "#f5f7fb",
    fontFamily: "Arial, sans-serif",
    color: "#1f2937",
    paddingBottom: "50px"
};

const headerStyle = {
    backgroundColor: "#1f2937",
    color: "white",
    padding: "20px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    boxShadow: "0 2px 8px rgba(0,0,0,0.12)"
};

const headerTitleStyle = { margin: 0, fontSize: "28px", fontWeight: "700" };
const headerSubtitleStyle = { margin: "6px 0 0", color: "#d1d5db", fontSize: "14px" };
const headerButtonsStyle = { display: "flex", gap: "10px", flexWrap: "wrap" };

const headerPrimaryButtonStyle = {
    padding: "10px 18px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    backgroundColor: "#2563eb",
    color: "white",
    fontWeight: "bold"
};

const headerSecondaryButtonStyle = {
    padding: "10px 18px",
    border: "1px solid #4b5563",
    borderRadius: "6px",
    cursor: "pointer",
    backgroundColor: "#374151",
    color: "white",
    fontWeight: "bold"
};

const containerStyle = {
    maxWidth: "1000px",
    margin: "30px auto",
    padding: "0 20px"
};

const introCardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "25px",
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap"
};

const introTitleStyle = {
    margin: "6px 0 8px",
    fontSize: "26px",
    color: "#111827"
};

const introTextStyle = {
    margin: 0,
    color: "#6b7280",
    lineHeight: 1.6
};

const smallLabelStyle = {
    color: "#2563eb",
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "1px"
};

const applicationBadgeStyle = {
    backgroundColor: "#eff6ff",
    color: "#2563eb",
    padding: "10px 16px",
    borderRadius: "20px",
    fontWeight: "bold",
    fontSize: "14px"
};

const cardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "28px",
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
};

const sectionHeaderStyle = {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "20px"
};

const sectionIconStyle = {
    width: "44px",
    height: "44px",
    borderRadius: "10px",
    backgroundColor: "#eff6ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "21px",
    flexShrink: 0
};

const sectionTitleStyle = { margin: 0, fontSize: "21px", color: "#111827" };
const sectionSubtitleStyle = { margin: "4px 0 0", color: "#6b7280", fontSize: "14px" };
const dividerStyle = { height: "1px", backgroundColor: "#e5e7eb", margin: "20px 0" };

const jobMainInfoStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "20px",
    flexWrap: "wrap"
};

const companyLabelStyle = {
    fontSize: "14px",
    color: "#6b7280",
    fontWeight: "600",
    marginBottom: "5px"
};

const jobRoleStyle = { margin: 0, color: "#2563eb", fontSize: "25px" };

const statusBadgeStyle = {
    backgroundColor: "#dcfce7",
    color: "#166534",
    padding: "7px 14px",
    borderRadius: "20px",
    fontWeight: "bold",
    fontSize: "13px"
};

const detailsGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: "12px"
};

const infoItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px",
    border: "1px solid #e5e7eb",
    borderRadius: "9px",
    backgroundColor: "#fafafa"
};

const infoIconStyle = { fontSize: "19px" };
const infoLabelStyle = { color: "#6b7280", fontSize: "12px", marginBottom: "3px" };
const infoValueStyle = { color: "#111827", fontWeight: "600", fontSize: "14px" };
const jobSectionStyle = { marginTop: "25px" };
const jobSectionTitleStyle = { marginBottom: "8px", fontSize: "17px", color: "#111827" };

const descriptionStyle = {
    color: "#4b5563",
    lineHeight: "1.7",
    margin: 0,
    whiteSpace: "pre-wrap"
};

const formSectionStyle = { marginTop: "28px" };

const formLabelStyle = {
    display: "block",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#111827",
    marginBottom: "6px"
};

const helperTextStyle = {
    color: "#6b7280",
    fontSize: "13px",
    margin: "0 0 12px",
    lineHeight: "1.5"
};

const optionGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "12px"
};

const optionStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textAlign: "left",
    padding: "16px",
    backgroundColor: "#fff",
    border: "1px solid #d1d5db",
    borderRadius: "9px",
    cursor: "pointer",
    color: "#374151",
    fontSize: "15px"
};

const selectedOptionStyle = {
    ...optionStyle,
    backgroundColor: "#eff6ff",
    border: "2px solid #2563eb",
    color: "#1d4ed8"
};

const optionIconStyle = {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    backgroundColor: "#dbeafe",
    color: "#2563eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    flexShrink: 0
};

const optionDescriptionStyle = {
    display: "block",
    color: "#6b7280",
    fontSize: "12px",
    marginTop: "3px",
    fontWeight: "normal"
};

const textareaStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    fontFamily: "Arial, sans-serif",
    outline: "none",
    resize: "vertical",
    lineHeight: "1.6"
};

const characterHintStyle = {
    marginTop: "7px",
    fontSize: "12px",
    color: "#9ca3af"
};

const uploadBoxStyle = {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "20px",
    border: "2px dashed #cbd5e1",
    borderRadius: "10px",
    backgroundColor: "#f8fafc",
    cursor: "pointer",
    flexWrap: "wrap"
};

const uploadIconStyle = {
    width: "50px",
    height: "50px",
    borderRadius: "10px",
    backgroundColor: "#dbeafe",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    flexShrink: 0
};

const fileNameStyle = {
    fontWeight: "bold",
    color: "#1f2937",
    fontSize: "16px"
};

const fileHelpStyle = {
    color: "#6b7280",
    fontSize: "13px",
    marginTop: "5px"
};

const browseButtonStyle = {
    marginLeft: "auto",
    padding: "9px 15px",
    backgroundColor: "#2563eb",
    color: "white",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "bold",
    flexShrink: 0
};

const selectedFileStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "10px",
    padding: "10px 12px",
    backgroundColor: "#dcfce7",
    color: "#166534",
    borderRadius: "6px",
    fontSize: "13px",
    overflowWrap: "anywhere"
};

const errorStyle = {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
    color: "#991b1b",
    backgroundColor: "#fee2e2",
    border: "1px solid #fecaca",
    padding: "14px",
    borderRadius: "8px",
    marginTop: "25px",
    lineHeight: "1.5"
};

const successStyle = {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
    color: "#166534",
    backgroundColor: "#dcfce7",
    border: "1px solid #bbf7d0",
    padding: "14px",
    borderRadius: "8px",
    marginTop: "25px",
    lineHeight: "1.5"
};

const messageIconStyle = { fontSize: "20px", fontWeight: "bold" };

const submitAreaStyle = {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "30px",
    paddingTop: "20px",
    borderTop: "1px solid #e5e7eb",
    flexWrap: "wrap"
};

const cancelButtonStyle = {
    padding: "12px 22px",
    backgroundColor: "#f3f4f6",
    color: "#374151",
    border: "1px solid #d1d5db",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "bold"
};

const submitButtonStyle = {
    padding: "12px 25px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    gap: "8px"
};

const disabledSubmitButtonStyle = {
    ...submitButtonStyle,
    backgroundColor: "#9ca3af",
    cursor: "not-allowed"
};

const privacyTextStyle = {
    textAlign: "center",
    color: "#9ca3af",
    fontSize: "12px",
    margin: "18px 0 0"
};

const primaryButtonStyle = {
    padding: "12px 24px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "15px"
};

const emptyCardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "50px",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
};

const emptyIconStyle = { fontSize: "45px", marginBottom: "15px" };
const mutedTextStyle = { color: "#6b7280", lineHeight: "1.6" };

export default ApplyJob;
