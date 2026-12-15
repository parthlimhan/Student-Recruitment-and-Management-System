import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function EditProfile() {

    const navigate = useNavigate();
    const location = useLocation();

    const loggedInStudent = JSON.parse(
        localStorage.getItem("student")
    );

    // =========================================================
    // BASIC STUDENT PROFILE
    // =========================================================

    const [student, setStudent] = useState({
        contactNumber: "",
        currentLocation: "",
        experienceYears: 0,
        technicalSkills: "",
        softSkills: "",
        hobbies: "",
        interests: "",
        preferredJobRole: "",
        preferredJobLocation: ""
    });

    // =========================================================
    // EDUCATION
    // =========================================================

    const [education, setEducation] = useState({
        qualification: "",
        instituteName: "",
        boardOrUniversity: "",
        passingYear: "",
        percentage: ""
    });

    const [educations, setEducations] = useState([]);

    // =========================================================
    // CERTIFICATION
    // =========================================================

    const [certification, setCertification] = useState({
        certificationName: "",
        credentialId: "",
        credentialUrl: "",
        issueYear: "",
        issuingOrganization: ""
    });

    const [certifications, setCertifications] = useState([]);

    // =========================================================
    // PROJECT
    // =========================================================

    const [project, setProject] = useState({
        projectTitle: "",
        projectDescription: "",
        technologiesUsed: "",
        projectLink: ""
    });

    const [projects, setProjects] = useState([]);

    // =========================================================
    // EXPERIENCE
    // =========================================================

    const [experience, setExperience] = useState({
        companyName: "",
        employmentType: "",
        startYear: "",
        endYear: "",
        jobTitle: "",
        jobDescription: ""
    });

    const [experiences, setExperiences] = useState([]);

    // =========================================================
    // LOAD DATA
    // =========================================================

    useEffect(() => {

        if (!loggedInStudent) {
            navigate("/");
            return;
        }

        const studentId =
            loggedInStudent.studentId;

        axios
            .get(
                `http://localhost:8081/students/${studentId}`
            )
            .then((response) => {

                const data = response.data;

                setStudent({
                    contactNumber:
                        data.contactNumber || "",

                    currentLocation:
                        data.currentLocation || "",

                    experienceYears:
                        data.experienceYears ?? 0,

                    technicalSkills:
                        data.technicalSkills || "",

                    softSkills:
                        data.softSkills || "",

                    hobbies:
                        data.hobbies || "",

                    interests:
                        data.interests || "",

                    preferredJobRole:
                        data.preferredJobRole || "",

                    preferredJobLocation:
                        data.preferredJobLocation || ""
                });

            })
            .catch((error) => {

                console.error(
                    "Error loading student:",
                    error
                );

            });

        loadEducations(studentId);
        loadCertifications(studentId);
        loadProjects(studentId);
        loadExperiences(studentId);

    }, []);

    // =========================================================
    // LOAD EDUCATIONS
    // =========================================================

    const loadEducations = async (studentId) => {

        try {

            const response = await axios.get(
                `http://localhost:8081/students/${studentId}/educations`
            );

            setEducations(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.error(
                "Error loading education:",
                error.response?.data || error
            );

        }
    };

    // =========================================================
    // LOAD CERTIFICATIONS
    // =========================================================

    const loadCertifications = async (studentId) => {

        try {

            const response = await axios.get(
                `http://localhost:8081/students/${studentId}/certifications`
            );

            setCertifications(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.error(
                "Error loading certifications:",
                error.response?.data || error
            );

        }
    };

    // =========================================================
    // LOAD PROJECTS
    // =========================================================

    const loadProjects = async (studentId) => {

        try {

            const response = await axios.get(
                `http://localhost:8081/students/${studentId}/projects`
            );

            setProjects(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.error(
                "Error loading projects:",
                error.response?.data || error
            );

        }
    };

    // =========================================================
    // LOAD EXPERIENCES
    // =========================================================

    const loadExperiences = async (studentId) => {

        try {

            const response = await axios.get(
                `http://localhost:8081/students/${studentId}/experiences`
            );

            setExperiences(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.error(
                "Error loading experiences:",
                error.response?.data || error
            );

        }
    };

    // =========================================================
    // BASIC PROFILE CHANGE
    // =========================================================

    const handleStudentChange = (e) => {

        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });

    };

    // =========================================================
    // EDUCATION CHANGE
    // =========================================================

    const handleEducationChange = (e) => {

        setEducation({
            ...education,
            [e.target.name]: e.target.value
        });

    };

    // =========================================================
    // CERTIFICATION CHANGE
    // =========================================================

    const handleCertificationChange = (e) => {

        setCertification({
            ...certification,
            [e.target.name]: e.target.value
        });

    };

    // =========================================================
    // PROJECT CHANGE
    // =========================================================

    const handleProjectChange = (e) => {

        setProject({
            ...project,
            [e.target.name]: e.target.value
        });

    };

    // =========================================================
    // EXPERIENCE CHANGE
    // =========================================================

    const handleExperienceChange = (e) => {

        setExperience({
            ...experience,
            [e.target.name]: e.target.value
        });

    };

    // =========================================================
    // UPDATE BASIC PROFILE
    // =========================================================

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const studentId = loggedInStudent.studentId;

        const studentData = {
            contactNumber: student.contactNumber,
            currentLocation: student.currentLocation,
            experienceYears: student.experienceYears
                ? Number(student.experienceYears)
                : 0,
            technicalSkills: student.technicalSkills,
            softSkills: student.softSkills,
            hobbies: student.hobbies,
            interests: student.interests,
            preferredJobRole: student.preferredJobRole,
            preferredJobLocation: student.preferredJobLocation
        };

        const response = await axios.put(
            `http://localhost:8081/students/${studentId}`,
            studentData
        );

        // Keep the latest student information in localStorage.
        // Preserve fields such as firstName and email.
        const updatedStudent = {
            ...loggedInStudent,
            ...response.data,
            ...studentData,
            studentId
        };

        localStorage.setItem(
            "student",
            JSON.stringify(updatedStudent)
        );

        alert("Profile Updated Successfully");

        // Return to the dashboard and signal that it should refresh.
        navigate("/dashboard", {
            state: {
                refreshProfile: true
            }
        });

    } catch (error) {
        console.error(
            "Error updating profile:",
            error.response?.data || error
        );

        alert(
            error.response?.data?.message ||
            "Unable to update profile. Please try again."
        );
    }
};

    // =========================================================
    // ADD EDUCATION
    // =========================================================

    const addEducation = async (e) => {

        e.preventDefault();

        try {

            const studentId =
                loggedInStudent.studentId;

            if (!education.qualification) {

                alert(
                    "Please select a qualification."
                );

                return;
            }

            const educationData = {

                qualification:
                    education.qualification,

                instituteName:
                    education.instituteName.trim(),

                boardOrUniversity:
                    education.boardOrUniversity.trim(),

                passingYear:
                    education.passingYear
                        ? Number(education.passingYear)
                        : null,

                percentage:
                    education.percentage !== ""
                        ? Number(education.percentage)
                        : null
            };

            console.log(
                "Sending education data:",
                educationData
            );

            const response = await axios.post(
                `http://localhost:8081/students/${studentId}/educations`,
                educationData
            );

            console.log(
                "Education added successfully:",
                response.data
            );

            alert(
                "Education Added Successfully"
            );

            setEducation({
                qualification: "",
                instituteName: "",
                boardOrUniversity: "",
                passingYear: "",
                percentage: ""
            });

            await loadEducations(studentId);

        } catch (error) {

            console.error(
                "Error adding education:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Unable to add education."
            );
        }
    };

    // =========================================================
    // ADD CERTIFICATION
    // =========================================================

    const addCertification = async (e) => {

        e.preventDefault();

        try {

            const studentId =
                loggedInStudent.studentId;

            await axios.post(
                `http://localhost:8081/students/${studentId}/certifications`,
                certification
            );

            alert(
                "Certification Added Successfully"
            );

            setCertification({
                certificationName: "",
                credentialId: "",
                credentialUrl: "",
                issueYear: "",
                issuingOrganization: ""
            });

            loadCertifications(studentId);

        } catch (error) {

            console.error(
                "Error adding certification:",
                error.response?.data || error
            );

            alert(
                "Unable to add certification."
            );

        }
    };

    // =========================================================
    // ADD PROJECT
    // =========================================================

    const addProject = async (e) => {

        e.preventDefault();

        try {

            const studentId =
                loggedInStudent.studentId;

            await axios.post(
                `http://localhost:8081/students/${studentId}/projects`,
                project
            );

            alert(
                "Project Added Successfully"
            );

            setProject({
                projectTitle: "",
                projectDescription: "",
                technologiesUsed: "",
                projectLink: ""
            });

            loadProjects(studentId);

        } catch (error) {

            console.error(
                "Error adding project:",
                error.response?.data || error
            );

            alert(
                "Unable to add project."
            );

        }
    };

    // =========================================================
    // ADD EXPERIENCE
    // =========================================================

    const addExperience = async (e) => {

        e.preventDefault();

        try {

            const studentId =
                loggedInStudent.studentId;

            await axios.post(
                `http://localhost:8081/students/${studentId}/experiences`,
                experience
            );

            alert(
                "Experience Added Successfully"
            );

            setExperience({
                companyName: "",
                employmentType: "",
                startYear: "",
                endYear: "",
                jobTitle: "",
                jobDescription: ""
            });

            loadExperiences(studentId);

        } catch (error) {

            console.error(
                "Error adding experience:",
                error.response?.data || error
            );

            alert(
                "Unable to add experience."
            );

        }
    };

    // =========================================================
    // DELETE EDUCATION
    // =========================================================

    const deleteEducation = async (
        educationId
    ) => {

        try {

            await axios.delete(
                `http://localhost:8081/educations/${educationId}`
            );

            alert(
                "Education Deleted Successfully"
            );

            loadEducations(
                loggedInStudent.studentId
            );

        } catch (error) {

            console.error(
                "Error deleting education:",
                error.response?.data || error
            );

            alert(
                "Unable to delete education."
            );

        }
    };

    // =========================================================
    // DELETE CERTIFICATION
    // =========================================================

    const deleteCertification = async (
        certificationId
    ) => {

        try {

            await axios.delete(
                `http://localhost:8081/certifications/${certificationId}`
            );

            alert(
                "Certification Deleted Successfully"
            );

            loadCertifications(
                loggedInStudent.studentId
            );

        } catch (error) {

            console.error(
                "Error deleting certification:",
                error.response?.data || error
            );

            alert(
                "Unable to delete certification."
            );

        }
    };

    // =========================================================
    // DELETE PROJECT
    // =========================================================

    const deleteProject = async (
        projectId
    ) => {

        try {

            await axios.delete(
                `http://localhost:8081/projects/${projectId}`
            );

            alert(
                "Project Deleted Successfully"
            );

            loadProjects(
                loggedInStudent.studentId
            );

        } catch (error) {

            console.error(
                "Error deleting project:",
                error.response?.data || error
            );

            alert(
                "Unable to delete project."
            );

        }
    };

    // =========================================================
    // DELETE EXPERIENCE
    // =========================================================

    const deleteExperience = async (
        experienceId
    ) => {

        try {

            await axios.delete(
                `http://localhost:8081/experiences/${experienceId}`
            );

            alert(
                "Experience Deleted Successfully"
            );

            loadExperiences(
                loggedInStudent.studentId
            );

        } catch (error) {

            console.error(
                "Error deleting experience:",
                error.response?.data || error
            );

            alert(
                "Unable to delete experience."
            );

        }
    };

    // =========================================================
    // PAGE
    // =========================================================

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg, #eef2ff 0%, #f8fafc 45%, #eff6ff 100%)",
                fontFamily:
                    "'Segoe UI', Arial, sans-serif",
                color: "#1e293b",
                paddingBottom: "60px"
            }}
        >

            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}

            <header
                style={{
                    background:
                        "linear-gradient(135deg, #1e3a8a, #2563eb)",
                    color: "white",
                    padding: "22px 5%",
                    boxShadow:
                        "0 4px 18px rgba(37,99,235,0.25)",
                    position: "sticky",
                    top: 0,
                    zIndex: 100
                }}
            >

                <div
                    style={{
                        maxWidth: "1200px",
                        margin: "0 auto",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "20px",
                        flexWrap: "wrap"
                    }}
                >

                    <div>

                        <div
                            style={{
                                fontSize: "13px",
                                fontWeight: "600",
                                letterSpacing: "1.5px",
                                textTransform: "uppercase",
                                opacity: 0.85,
                                marginBottom: "5px"
                            }}
                        >
                            Student Recruitment & Management System
                        </div>

                        <h1
                            style={{
                                margin: 0,
                                fontSize: "30px",
                                fontWeight: "700"
                            }}
                        >
                            ✨ Edit Profile
                        </h1>

                    </div>

                    <button
                        onClick={() =>
                            navigate("/dashboard")
                        }
                        style={headerButtonStyle}
                    >
                        ← Back to Dashboard
                    </button>

                </div>

            </header>

            {/* ================================================= */}
            {/* PAGE CONTENT */}
            {/* ================================================= */}

            <main
                style={{
                    maxWidth: "1100px",
                    margin: "35px auto",
                    padding: "0 20px"
                }}
            >

                {/* INTRO */}
                <div
                    style={{
                        background: "white",
                        borderRadius: "18px",
                        padding: "25px 30px",
                        marginBottom: "25px",
                        boxShadow:
                            "0 8px 30px rgba(15,23,42,0.08)",
                        border:
                            "1px solid #e2e8f0"
                    }}
                >

                    <h2
                        style={{
                            margin: "0 0 8px",
                            color: "#1e3a8a"
                        }}
                    >
                        Build Your Professional Profile
                    </h2>

                    <p
                        style={{
                            margin: 0,
                            color: "#64748b",
                            lineHeight: 1.6
                        }}
                    >
                        Keep your profile updated with your
                        skills, education, certifications,
                        projects and work experience to improve
                        your opportunities.
                    </p>

                </div>

                {/* ================================================= */}
                {/* BASIC PROFILE */}
                {/* ================================================= */}

                <section style={sectionStyle}>

                    <div style={sectionHeaderStyle}>

                        <div
                            style={{
                                ...iconStyle,
                                backgroundColor: "#dbeafe",
                                color: "#2563eb"
                            }}
                        >
                            👤
                        </div>

                        <div>

                            <h2 style={sectionTitleStyle}>
                                Basic Profile
                            </h2>

                            <p style={sectionSubtitleStyle}>
                                Update your professional and contact information.
                            </p>

                        </div>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div style={formGrid}>

                            <FormField
                                label="Contact Number"
                                name="contactNumber"
                                placeholder="Enter contact number"
                                value={student.contactNumber}
                                onChange={handleStudentChange}
                            />

                            <FormField
                                label="Current Location"
                                name="currentLocation"
                                placeholder="e.g. Pune, Maharashtra"
                                value={student.currentLocation}
                                onChange={handleStudentChange}
                            />

                            <FormField
                                label="Experience Years"
                                name="experienceYears"
                                type="number"
                                placeholder="e.g. 2"
                                value={student.experienceYears}
                                onChange={handleStudentChange}
                            />

                            <FormField
                                label="Technical Skills"
                                name="technicalSkills"
                                placeholder="e.g. Java, React, MySQL"
                                value={student.technicalSkills}
                                onChange={handleStudentChange}
                            />

                            <FormField
                                label="Soft Skills"
                                name="softSkills"
                                placeholder="e.g. Communication, Leadership"
                                value={student.softSkills}
                                onChange={handleStudentChange}
                            />

                            <FormField
                                label="Hobbies"
                                name="hobbies"
                                placeholder="e.g. Reading, Cricket"
                                value={student.hobbies}
                                onChange={handleStudentChange}
                            />

                            <FormField
                                label="Interests"
                                name="interests"
                                placeholder="e.g. Software Development"
                                value={student.interests}
                                onChange={handleStudentChange}
                            />

                            <FormField
                                label="Preferred Job Role"
                                name="preferredJobRole"
                                placeholder="e.g. Java Developer"
                                value={student.preferredJobRole}
                                onChange={handleStudentChange}
                            />

                            <FormField
                                label="Preferred Job Location"
                                name="preferredJobLocation"
                                placeholder="e.g. Pune / Bangalore"
                                value={student.preferredJobLocation}
                                onChange={handleStudentChange}
                            />

                        </div>

                        <button
                            type="submit"
                            style={primaryButtonStyle}
                        >
                            ✓ Update Basic Profile
                        </button>

                    </form>

                </section>

                {/* ================================================= */}
                {/* EDUCATION */}
                {/* ================================================= */}

                <section style={sectionStyle}>

                    <SectionHeading
                        icon="🎓"
                        title="Education"
                        subtitle="Add your academic qualifications."
                        color="#7c3aed"
                    />

                    <form onSubmit={addEducation}>

                        <div style={formGrid}>

                            <div>

                                <label style={labelStyle}>
                                    Qualification
                                </label>

                                <select
                                    name="qualification"
                                    value={education.qualification}
                                    onChange={handleEducationChange}
                                    style={inputStyle}
                                    required
                                >

                                    <option value="">
                                        Select Qualification
                                    </option>

                                    <option value="10TH">
                                        10th
                                    </option>

                                    <option value="12TH">
                                        12th
                                    </option>

                                    <option value="DIPLOMA">
                                        Diploma
                                    </option>

                                    <option value="GRADUATION">
                                        Graduation
                                    </option>

                                    <option value="POST_GRADUATION">
                                        Post Graduation
                                    </option>

                                    <option value="OTHER">
                                        Other
                                    </option>

                                </select>

                            </div>

                            <FormField
                                label="Institute Name"
                                name="instituteName"
                                placeholder="Enter institute name"
                                value={education.instituteName}
                                onChange={handleEducationChange}
                            />

                            <FormField
                                label="Board / University"
                                name="boardOrUniversity"
                                placeholder="Enter board or university"
                                value={education.boardOrUniversity}
                                onChange={handleEducationChange}
                            />

                            <FormField
                                label="Passing Year"
                                name="passingYear"
                                type="number"
                                placeholder="e.g. 2025"
                                value={education.passingYear}
                                onChange={handleEducationChange}
                            />

                            <FormField
                                label="Percentage"
                                name="percentage"
                                type="number"
                                placeholder="e.g. 85.50"
                                value={education.percentage}
                                onChange={handleEducationChange}
                            />

                        </div>

                        <button
                            type="submit"
                            style={{
                                ...primaryButtonStyle,
                                background:
                                    "linear-gradient(135deg, #7c3aed, #8b5cf6)"
                            }}
                        >
                            + Add Education
                        </button>

                    </form>

                    <ExistingTitle>
                        Added Education
                    </ExistingTitle>

                    {educations.length === 0 ? (

                        <EmptyState text="No education added yet." />

                    ) : (

                        <div>

                            {educations.map(
                                (item, index) => (

                                    <div
                                        key={
                                            item.educationId ||
                                            index
                                        }
                                        style={{
                                            ...recordCardStyle,
                                            borderLeft:
                                                "5px solid #7c3aed"
                                        }}
                                    >

                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent:
                                                    "space-between",
                                                gap: "15px",
                                                alignItems:
                                                    "flex-start"
                                            }}
                                        >

                                            <div>

                                                <div style={smallBadgeStyle}>
                                                    EDUCATION #{index + 1}
                                                </div>

                                                <h3
                                                    style={{
                                                        margin:
                                                            "8px 0 15px",
                                                        color:
                                                            "#4c1d95"
                                                    }}
                                                >
                                                    {item.qualification ||
                                                        "Not Provided"}
                                                </h3>

                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    deleteEducation(
                                                        item.educationId
                                                    )
                                                }
                                                style={deleteButtonStyle}
                                            >
                                                🗑 Delete
                                            </button>

                                        </div>

                                        <div style={recordGrid}>

                                            <InfoItem
                                                label="Institute"
                                                value={
                                                    item.instituteName
                                                }
                                            />

                                            <InfoItem
                                                label="Board / University"
                                                value={
                                                    item.boardOrUniversity
                                                }
                                            />

                                            <InfoItem
                                                label="Passing Year"
                                                value={
                                                    item.passingYear
                                                }
                                            />

                                            <InfoItem
                                                label="Percentage"
                                                value={
                                                    item.percentage !==
                                                        null &&
                                                    item.percentage !==
                                                        undefined
                                                        ? `${item.percentage}%`
                                                        : null
                                                }
                                            />

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </section>

                {/* ================================================= */}
                {/* CERTIFICATIONS */}
                {/* ================================================= */}

                <section style={sectionStyle}>

                    <SectionHeading
                        icon="🏆"
                        title="Certifications"
                        subtitle="Showcase your professional certifications."
                        color="#d97706"
                    />

                    <form onSubmit={addCertification}>

                        <div style={formGrid}>

                            <FormField
                                label="Certification Name"
                                name="certificationName"
                                placeholder="e.g. Java Certification"
                                value={
                                    certification.certificationName
                                }
                                onChange={
                                    handleCertificationChange
                                }
                            />

                            <FormField
                                label="Issuing Organization"
                                name="issuingOrganization"
                                placeholder="e.g. Oracle"
                                value={
                                    certification.issuingOrganization
                                }
                                onChange={
                                    handleCertificationChange
                                }
                            />

                            <FormField
                                label="Credential ID"
                                name="credentialId"
                                placeholder="Enter credential ID"
                                value={
                                    certification.credentialId
                                }
                                onChange={
                                    handleCertificationChange
                                }
                            />

                            <FormField
                                label="Issue Year"
                                name="issueYear"
                                type="number"
                                placeholder="e.g. 2025"
                                value={
                                    certification.issueYear
                                }
                                onChange={
                                    handleCertificationChange
                                }
                            />

                        </div>

                        <FormField
                            label="Credential URL"
                            name="credentialUrl"
                            placeholder="https://..."
                            value={
                                certification.credentialUrl
                            }
                            onChange={
                                handleCertificationChange
                            }
                        />

                        <button
                            type="submit"
                            style={{
                                ...primaryButtonStyle,
                                background:
                                    "linear-gradient(135deg, #d97706, #f59e0b)"
                            }}
                        >
                            + Add Certification
                        </button>

                    </form>

                    <ExistingTitle>
                        Added Certifications
                    </ExistingTitle>

                    {certifications.length === 0 ? (

                        <EmptyState text="No certifications added yet." />

                    ) : (

                        certifications.map(
                            (item, index) => (

                                <div
                                    key={
                                        item.certificationId ||
                                        index
                                    }
                                    style={{
                                        ...recordCardStyle,
                                        borderLeft:
                                            "5px solid #d97706"
                                    }}
                                >

                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent:
                                                "space-between",
                                            gap: "15px"
                                        }}
                                    >

                                        <div>

                                            <div
                                                style={{
                                                    ...smallBadgeStyle,
                                                    backgroundColor:
                                                        "#fef3c7",
                                                    color:
                                                        "#92400e"
                                                }}
                                            >
                                                CERTIFICATION
                                            </div>

                                            <h3
                                                style={{
                                                    margin:
                                                        "8px 0 15px",
                                                    color:
                                                        "#92400e"
                                                }}
                                            >
                                                {item.certificationName ||
                                                    "Not Provided"}
                                            </h3>

                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                deleteCertification(
                                                    item.certificationId
                                                )
                                            }
                                            style={deleteButtonStyle}
                                        >
                                            🗑 Delete
                                        </button>

                                    </div>

                                    <div style={recordGrid}>

                                        <InfoItem
                                            label="Organization"
                                            value={
                                                item.issuingOrganization
                                            }
                                        />

                                        <InfoItem
                                            label="Issue Year"
                                            value={
                                                item.issueYear
                                            }
                                        />

                                        <InfoItem
                                            label="Credential ID"
                                            value={
                                                item.credentialId
                                            }
                                        />

                                        <InfoItem
                                            label="Credential URL"
                                            value={
                                                item.credentialUrl
                                            }
                                        />

                                    </div>

                                </div>

                            )
                        )

                    )}

                </section>

                {/* ================================================= */}
                {/* PROJECTS */}
                {/* ================================================= */}

                <section style={sectionStyle}>

                    <SectionHeading
                        icon="💻"
                        title="Projects"
                        subtitle="Highlight the projects that demonstrate your skills."
                        color="#0891b2"
                    />

                    <form onSubmit={addProject}>

                        <div style={formGrid}>

                            <FormField
                                label="Project Title"
                                name="projectTitle"
                                placeholder="e.g. Student Recruitment System"
                                value={
                                    project.projectTitle
                                }
                                onChange={
                                    handleProjectChange
                                }
                            />

                            <FormField
                                label="Technologies Used"
                                name="technologiesUsed"
                                placeholder="e.g. React, Spring Boot, MySQL"
                                value={
                                    project.technologiesUsed
                                }
                                onChange={
                                    handleProjectChange
                                }
                            />

                        </div>

                        <FormField
                            label="Project Description"
                            name="projectDescription"
                            textarea
                            placeholder="Describe your project..."
                            value={
                                project.projectDescription
                            }
                            onChange={
                                handleProjectChange
                            }
                        />

                        <FormField
                            label="Project Link"
                            name="projectLink"
                            placeholder="https://github.com/..."
                            value={
                                project.projectLink
                            }
                            onChange={
                                handleProjectChange
                            }
                        />

                        <button
                            type="submit"
                            style={{
                                ...primaryButtonStyle,
                                background:
                                    "linear-gradient(135deg, #0891b2, #06b6d4)"
                            }}
                        >
                            + Add Project
                        </button>

                    </form>

                    <ExistingTitle>
                        Added Projects
                    </ExistingTitle>

                    {projects.length === 0 ? (

                        <EmptyState text="No projects added yet." />

                    ) : (

                        projects.map(
                            (item, index) => (

                                <div
                                    key={
                                        item.projectId ||
                                        index
                                    }
                                    style={{
                                        ...recordCardStyle,
                                        borderLeft:
                                            "5px solid #0891b2"
                                    }}
                                >

                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent:
                                                "space-between",
                                            gap: "15px"
                                        }}
                                    >

                                        <div>

                                            <div
                                                style={{
                                                    ...smallBadgeStyle,
                                                    backgroundColor:
                                                        "#cffafe",
                                                    color:
                                                        "#155e75"
                                                }}
                                            >
                                                PROJECT #{index + 1}
                                            </div>

                                            <h3
                                                style={{
                                                    margin:
                                                        "8px 0 15px",
                                                    color:
                                                        "#155e75"
                                                }}
                                            >
                                                {item.projectTitle ||
                                                    "Not Provided"}
                                            </h3>

                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                deleteProject(
                                                    item.projectId
                                                )
                                            }
                                            style={deleteButtonStyle}
                                        >
                                            🗑 Delete
                                        </button>

                                    </div>

                                    <div style={recordGrid}>

                                        <InfoItem
                                            label="Technologies"
                                            value={
                                                item.technologiesUsed
                                            }
                                        />

                                        <InfoItem
                                            label="Project Link"
                                            value={
                                                item.projectLink
                                            }
                                        />

                                    </div>

                                    <div
                                        style={{
                                            marginTop: "18px",
                                            padding: "15px",
                                            backgroundColor:
                                                "#f0fdfa",
                                            borderRadius:
                                                "10px"
                                        }}
                                    >

                                        <strong>
                                            Description
                                        </strong>

                                        <p
                                            style={{
                                                margin:
                                                    "7px 0 0",
                                                color:
                                                    "#475569",
                                                lineHeight:
                                                    1.6
                                            }}
                                        >
                                            {item.projectDescription ||
                                                "Not Provided"}
                                        </p>

                                    </div>

                                </div>

                            )
                        )

                    )}

                </section>

                {/* ================================================= */}
                {/* WORK EXPERIENCE */}
                {/* ================================================= */}

                <section style={sectionStyle}>

                    <SectionHeading
                        icon="💼"
                        title="Work Experience"
                        subtitle="Add your previous professional experience."
                        color="#059669"
                    />

                    <form onSubmit={addExperience}>

                        <div style={formGrid}>

                            <FormField
                                label="Company Name"
                                name="companyName"
                                placeholder="Enter company name"
                                value={
                                    experience.companyName
                                }
                                onChange={
                                    handleExperienceChange
                                }
                            />

                            <div>

                                <label style={labelStyle}>
                                    Employment Type
                                </label>

                                <select
                                    name="employmentType"
                                    value={
                                        experience.employmentType
                                    }
                                    onChange={
                                        handleExperienceChange
                                    }
                                    style={inputStyle}
                                >

                                    <option value="">
                                        Select Employment Type
                                    </option>

                                    <option value="FULL_TIME">
                                        Full Time
                                    </option>

                                    <option value="PART_TIME">
                                        Part Time
                                    </option>

                                    <option value="INTERNSHIP">
                                        Internship
                                    </option>

                                    <option value="CONTRACT">
                                        Contract
                                    </option>

                                </select>

                            </div>

                            <FormField
                                label="Start Year"
                                name="startYear"
                                type="number"
                                placeholder="e.g. 2022"
                                value={
                                    experience.startYear
                                }
                                onChange={
                                    handleExperienceChange
                                }
                            />

                            <FormField
                                label="End Year"
                                name="endYear"
                                type="number"
                                placeholder="e.g. 2025"
                                value={
                                    experience.endYear
                                }
                                onChange={
                                    handleExperienceChange
                                }
                            />

                            <FormField
                                label="Job Title"
                                name="jobTitle"
                                placeholder="e.g. Software Developer"
                                value={
                                    experience.jobTitle
                                }
                                onChange={
                                    handleExperienceChange
                                }
                            />

                        </div>

                        <FormField
                            label="Job Description"
                            name="jobDescription"
                            textarea
                            placeholder="Describe your responsibilities and achievements..."
                            value={
                                experience.jobDescription
                            }
                            onChange={
                                handleExperienceChange
                            }
                        />

                        <button
                            type="submit"
                            style={{
                                ...primaryButtonStyle,
                                background:
                                    "linear-gradient(135deg, #059669, #10b981)"
                            }}
                        >
                            + Add Experience
                        </button>

                    </form>

                    <ExistingTitle>
                        Added Experience
                    </ExistingTitle>

                    {experiences.length === 0 ? (

                        <EmptyState text="No work experience added yet." />

                    ) : (

                        experiences.map(
                            (item, index) => (

                                <div
                                    key={
                                        item.experienceId ||
                                        index
                                    }
                                    style={{
                                        ...recordCardStyle,
                                        borderLeft:
                                            "5px solid #059669"
                                    }}
                                >

                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent:
                                                "space-between",
                                            gap: "15px"
                                        }}
                                    >

                                        <div>

                                            <div
                                                style={{
                                                    ...smallBadgeStyle,
                                                    backgroundColor:
                                                        "#d1fae5",
                                                    color:
                                                        "#065f46"
                                                }}
                                            >
                                                EXPERIENCE #{index + 1}
                                            </div>

                                            <h3
                                                style={{
                                                    margin:
                                                        "8px 0 15px",
                                                    color:
                                                        "#065f46"
                                                }}
                                            >
                                                {item.jobTitle ||
                                                    "Not Provided"}
                                            </h3>

                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                deleteExperience(
                                                    item.experienceId
                                                )
                                            }
                                            style={deleteButtonStyle}
                                        >
                                            🗑 Delete
                                        </button>

                                    </div>

                                    <div style={recordGrid}>

                                        <InfoItem
                                            label="Company"
                                            value={
                                                item.companyName
                                            }
                                        />

                                        <InfoItem
                                            label="Employment Type"
                                            value={
                                                item.employmentType
                                            }
                                        />

                                        <InfoItem
                                            label="Start Year"
                                            value={
                                                item.startYear
                                            }
                                        />

                                        <InfoItem
                                            label="End Year"
                                            value={
                                                item.endYear
                                            }
                                        />

                                    </div>

                                    <div
                                        style={{
                                            marginTop: "18px",
                                            padding: "15px",
                                            backgroundColor:
                                                "#ecfdf5",
                                            borderRadius:
                                                "10px"
                                        }}
                                    >

                                        <strong>
                                            Job Description
                                        </strong>

                                        <p
                                            style={{
                                                margin:
                                                    "7px 0 0",
                                                color:
                                                    "#475569",
                                                lineHeight:
                                                    1.6
                                            }}
                                        >
                                            {item.jobDescription ||
                                                "Not Provided"}
                                        </p>

                                    </div>

                                </div>

                            )
                        )

                    )}

                </section>

                {/* ================================================= */}
                {/* BOTTOM */}
                {/* ================================================= */}

                <div
                    style={{
                        textAlign: "center",
                        marginTop: "35px"
                    }}
                >

                    <button
                        onClick={() =>
                            navigate("/dashboard")
                        }
                        style={{
                            padding: "14px 35px",
                            border: "none",
                            borderRadius: "10px",
                            background:
                                "linear-gradient(135deg, #1e3a8a, #2563eb)",
                            color: "white",
                            cursor: "pointer",
                            fontWeight: "700",
                            fontSize: "15px",
                            boxShadow:
                                "0 6px 15px rgba(37,99,235,0.25)"
                        }}
                    >
                        ← Return to Dashboard
                    </button>

                </div>

            </main>

        </div>
    );
}

// =========================================================
// REUSABLE FORM FIELD
// =========================================================

function FormField({
    label,
    name,
    type = "text",
    placeholder,
    value,
    onChange,
    textarea = false
}) {

    return (

        <div
            style={{
                marginBottom: "4px"
            }}
        >

            <label style={labelStyle}>
                {label}
            </label>

            {textarea ? (

                <textarea
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    rows="5"
                    style={{
                        ...inputStyle,
                        resize: "vertical"
                    }}
                />

            ) : (

                <input
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    style={inputStyle}
                />

            )}

        </div>
    );
}

// =========================================================
// SECTION HEADING
// =========================================================

function SectionHeading({
    icon,
    title,
    subtitle,
    color
}) {

    return (

        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                marginBottom: "25px"
            }}
        >

            <div
                style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    backgroundColor:
                        `${color}18`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "25px"
                }}
            >
                {icon}
            </div>

            <div>

                <h2
                    style={{
                        margin: 0,
                        color: color,
                        fontSize: "24px"
                    }}
                >
                    {title}
                </h2>

                <p
                    style={{
                        margin: "4px 0 0",
                        color: "#64748b",
                        fontSize: "14px"
                    }}
                >
                    {subtitle}
                </p>

            </div>

        </div>
    );
}

// =========================================================
// EXISTING TITLE
// =========================================================

function ExistingTitle({ children }) {

    return (

        <h3
            style={{
                marginTop: "32px",
                marginBottom: "15px",
                color: "#334155",
                borderTop: "1px solid #e2e8f0",
                paddingTop: "25px",
                fontSize: "18px"
            }}
        >
            {children}
        </h3>

    );
}

// =========================================================
// INFO ITEM
// =========================================================

function InfoItem({
    label,
    value
}) {

    return (

        <div>

            <div
                style={{
                    fontSize: "12px",
                    color: "#64748b",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: "4px"
                }}
            >
                {label}
            </div>

            <div
                style={{
                    color: "#334155",
                    fontSize: "15px",
                    wordBreak: "break-word"
                }}
            >
                {value ||
                    "Not Provided"}
            </div>

        </div>
    );
}

// =========================================================
// EMPTY STATE
// =========================================================

function EmptyState({ text }) {

    return (

        <div
            style={{
                textAlign: "center",
                padding: "30px",
                backgroundColor: "#f8fafc",
                borderRadius: "12px",
                border: "1px dashed #cbd5e1",
                color: "#64748b"
            }}
        >

            <div
                style={{
                    fontSize: "30px",
                    marginBottom: "8px"
                }}
            >
                📭
            </div>

            <p
                style={{
                    margin: 0
                }}
            >
                {text}
            </p>

        </div>
    );
}

// =========================================================
// STYLES
// =========================================================

const sectionStyle = {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "18px",
    marginBottom: "25px",
    boxShadow:
        "0 8px 30px rgba(15,23,42,0.07)",
    border:
        "1px solid #e2e8f0"
};

const sectionHeaderStyle = {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "25px"
};

const sectionTitleStyle = {
    margin: 0,
    fontSize: "24px",
    color: "#1e293b"
};

const sectionSubtitleStyle = {
    margin: "5px 0 0",
    color: "#64748b",
    fontSize: "14px"
};

const iconStyle = {
    width: "50px",
    height: "50px",
    borderRadius: "14px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px"
};

const formGrid = {
    display: "grid",
    gridTemplateColumns:
        "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "18px",
    marginBottom: "18px"
};

const labelStyle = {
    display: "block",
    marginBottom: "7px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155"
};

const inputStyle = {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 14px",
    marginBottom: "15px",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    fontSize: "15px",
    color: "#1e293b",
    backgroundColor: "#f8fafc",
    outline: "none"
};

const primaryButtonStyle = {
    padding: "13px 22px",
    background:
        "linear-gradient(135deg, #2563eb, #3b82f6)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "14px",
    boxShadow:
        "0 5px 12px rgba(37,99,235,0.22)"
};

const headerButtonStyle = {
    padding: "11px 18px",
    border: "1px solid rgba(255,255,255,0.3)",
    borderRadius: "10px",
    backgroundColor:
        "rgba(255,255,255,0.12)",
    color: "white",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px"
};

const deleteButtonStyle = {
    padding: "9px 14px",
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "13px",
    whiteSpace: "nowrap"
};

const recordCardStyle = {
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "22px",
    marginBottom: "15px",
    backgroundColor: "#f8fafc",
    boxShadow:
        "0 3px 12px rgba(15,23,42,0.04)"
};

const recordGrid = {
    display: "grid",
    gridTemplateColumns:
        "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "18px"
};

const smallBadgeStyle = {
    display: "inline-block",
    padding: "5px 9px",
    borderRadius: "20px",
    backgroundColor: "#ede9fe",
    color: "#6d28d9",
    fontSize: "11px",
    fontWeight: "800",
    letterSpacing: "0.5px"
};

export default EditProfile;