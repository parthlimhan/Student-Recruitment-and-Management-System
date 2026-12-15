import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerStudent } from "../services/studentService";

function Register() {

    const navigate = useNavigate();

    const [studentData, setStudentData] = useState({
        registrationNumber: "",
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        email: "",
        password: "",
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

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setStudentData({
            ...studentData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await registerStudent(studentData);

            console.log(response);

            alert("Registration Successful!");

            navigate("/");

        } catch (error) {

            console.error(error);

            if (error.response?.data?.message) {

                alert(error.response.data.message);

            } else {

                alert("Registration Failed");

            }

        } finally {

            setLoading(false);

        }
    };

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #ecfdf5 100%)",
                fontFamily: "Arial, sans-serif",
                padding: "40px 20px",
                boxSizing: "border-box"
            }}
        >

            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}

            <div
                style={{
                    textAlign: "center",
                    marginBottom: "35px"
                }}
            >

                <h1
                    style={{
                        margin: 0,
                        color: "#1e3a8a",
                        fontSize: "32px",
                        fontWeight: "800"
                    }}
                >
                    Student Recruitment and Management System
                </h1>

                <p
                    style={{
                        marginTop: "10px",
                        color: "#64748b",
                        fontSize: "16px"
                    }}
                >
                    Create your student account
                </p>

            </div>

            {/* ================================================= */}
            {/* REGISTRATION CARD */}
            {/* ================================================= */}

            <div
                style={{
                    maxWidth: "900px",
                    margin: "0 auto",
                    backgroundColor: "white",
                    borderRadius: "18px",
                    boxShadow:
                        "0 15px 40px rgba(15, 23, 42, 0.12)",
                    overflow: "hidden"
                }}
            >

                {/* CARD HEADER */}

                <div
                    style={{
                        background:
                            "linear-gradient(135deg, #2563eb, #1d4ed8)",
                        color: "white",
                        padding: "28px 35px"
                    }}
                >

                    <h2
                        style={{
                            margin: 0,
                            fontSize: "25px"
                        }}
                    >
                        Student Registration
                    </h2>

                    <p
                        style={{
                            margin: "8px 0 0",
                            color: "#dbeafe"
                        }}
                    >
                        Enter your details to create your account
                    </p>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    style={{
                        padding: "35px"
                    }}
                >

                    {/* ================================================= */}
                    {/* BASIC INFORMATION */}
                    {/* ================================================= */}

                    <h3
                        style={{
                            color: "#1e293b",
                            marginBottom: "20px",
                            borderBottom: "2px solid #e2e8f0",
                            paddingBottom: "10px"
                        }}
                    >
                        Personal Information
                    </h3>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(260px, 1fr))",
                            gap: "20px"
                        }}
                    >

                        {/* REGISTRATION NUMBER */}

                        <div>
                            <label style={labelStyle}>
                                Registration Number
                            </label>

                            <input
                                type="text"
                                name="registrationNumber"
                                placeholder="Enter registration number"
                                value={studentData.registrationNumber}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                        </div>

                        {/* FIRST NAME */}

                        <div>
                            <label style={labelStyle}>
                                First Name
                            </label>

                            <input
                                type="text"
                                name="firstName"
                                placeholder="Enter first name"
                                value={studentData.firstName}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                        </div>

                        {/* LAST NAME */}

                        <div>
                            <label style={labelStyle}>
                                Last Name
                            </label>

                            <input
                                type="text"
                                name="lastName"
                                placeholder="Enter last name"
                                value={studentData.lastName}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                        </div>

                        {/* DATE OF BIRTH */}

                        <div>
                            <label style={labelStyle}>
                                Date of Birth
                            </label>

                            <input
                                type="date"
                                name="dateOfBirth"
                                value={studentData.dateOfBirth}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                        </div>

                        {/* EMAIL */}

                        <div>
                            <label style={labelStyle}>
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="example@email.com"
                                value={studentData.email}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                        </div>

                        {/* PASSWORD */}

                        <div>
                            <label style={labelStyle}>
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Create a password"
                                value={studentData.password}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                        </div>

                        {/* CONTACT */}

                        <div>
                            <label style={labelStyle}>
                                Contact Number
                            </label>

                            <input
                                type="text"
                                name="contactNumber"
                                placeholder="Enter contact number"
                                value={studentData.contactNumber}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                        </div>

                        {/* LOCATION */}

                        <div>
                            <label style={labelStyle}>
                                Current Location
                            </label>

                            <input
                                type="text"
                                name="currentLocation"
                                placeholder="e.g. Pune, Mumbai"
                                value={studentData.currentLocation}
                                onChange={handleChange}
                                required
                                style={inputStyle}
                            />
                        </div>

                    </div>

                    {/* ================================================= */}
                    {/* PROFESSIONAL INFORMATION */}
                    {/* ================================================= */}

                    <h3
                        style={{
                            color: "#1e293b",
                            marginTop: "35px",
                            marginBottom: "20px",
                            borderBottom: "2px solid #e2e8f0",
                            paddingBottom: "10px"
                        }}
                    >
                        Professional Information
                    </h3>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(260px, 1fr))",
                            gap: "20px"
                        }}
                    >

                        {/* EXPERIENCE */}

                        <div>
                            <label style={labelStyle}>
                                Experience (Years)
                            </label>

                            <input
                                type="number"
                                name="experienceYears"
                                min="0"
                                placeholder="0"
                                value={studentData.experienceYears}
                                onChange={handleChange}
                                style={inputStyle}
                            />
                        </div>

                        {/* JOB ROLE */}

                        <div>
                            <label style={labelStyle}>
                                Preferred Job Role
                            </label>

                            <input
                                type="text"
                                name="preferredJobRole"
                                placeholder="e.g. Java Developer"
                                value={studentData.preferredJobRole}
                                onChange={handleChange}
                                style={inputStyle}
                            />
                        </div>

                        {/* JOB LOCATION */}

                        <div>
                            <label style={labelStyle}>
                                Preferred Job Location
                            </label>

                            <input
                                type="text"
                                name="preferredJobLocation"
                                placeholder="e.g. Pune, Bangalore"
                                value={studentData.preferredJobLocation}
                                onChange={handleChange}
                                style={inputStyle}
                            />
                        </div>

                    </div>

                    {/* ================================================= */}
                    {/* SKILLS */}
                    {/* ================================================= */}

                    <h3
                        style={{
                            color: "#1e293b",
                            marginTop: "35px",
                            marginBottom: "20px",
                            borderBottom: "2px solid #e2e8f0",
                            paddingBottom: "10px"
                        }}
                    >
                        Skills & Interests
                    </h3>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(260px, 1fr))",
                            gap: "20px"
                        }}
                    >

                        {/* TECHNICAL SKILLS */}

                        <div>
                            <label style={labelStyle}>
                                Technical Skills
                            </label>

                            <textarea
                                name="technicalSkills"
                                placeholder="Java, Spring Boot, MySQL, React..."
                                value={studentData.technicalSkills}
                                onChange={handleChange}
                                rows="4"
                                style={textareaStyle}
                            />
                        </div>

                        {/* SOFT SKILLS */}

                        <div>
                            <label style={labelStyle}>
                                Soft Skills
                            </label>

                            <textarea
                                name="softSkills"
                                placeholder="Communication, Leadership, Teamwork..."
                                value={studentData.softSkills}
                                onChange={handleChange}
                                rows="4"
                                style={textareaStyle}
                            />
                        </div>

                        {/* HOBBIES */}

                        <div>
                            <label style={labelStyle}>
                                Hobbies
                            </label>

                            <textarea
                                name="hobbies"
                                placeholder="Reading, Sports, Music..."
                                value={studentData.hobbies}
                                onChange={handleChange}
                                rows="4"
                                style={textareaStyle}
                            />
                        </div>

                        {/* INTERESTS */}

                        <div>
                            <label style={labelStyle}>
                                Interests
                            </label>

                            <textarea
                                name="interests"
                                placeholder="Technology, AI, Web Development..."
                                value={studentData.interests}
                                onChange={handleChange}
                                rows="4"
                                style={textareaStyle}
                            />
                        </div>

                    </div>

                    {/* ================================================= */}
                    {/* BUTTONS */}
                    {/* ================================================= */}

                    <div
                        style={{
                            display: "flex",
                            gap: "15px",
                            marginTop: "35px",
                            flexWrap: "wrap"
                        }}
                    >

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                flex: 1,
                                minWidth: "200px",
                                padding: "14px",
                                background:
                                    loading
                                        ? "#94a3b8"
                                        : "linear-gradient(135deg, #2563eb, #1d4ed8)",
                                color: "white",
                                border: "none",
                                borderRadius: "8px",
                                cursor:
                                    loading
                                        ? "not-allowed"
                                        : "pointer",
                                fontSize: "16px",
                                fontWeight: "bold"
                            }}
                        >
                            {loading
                                ? "Creating Account..."
                                : "Create Student Account"}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            style={{
                                flex: 1,
                                minWidth: "200px",
                                padding: "14px",
                                backgroundColor: "#f1f5f9",
                                color: "#334155",
                                border: "1px solid #cbd5e1",
                                borderRadius: "8px",
                                cursor: "pointer",
                                fontSize: "16px",
                                fontWeight: "bold"
                            }}
                        >
                            Back to Login
                        </button>

                    </div>

                </form>

            </div>

            {/* FOOTER */}

            <p
                style={{
                    textAlign: "center",
                    color: "#64748b",
                    marginTop: "25px",
                    fontSize: "14px"
                }}
            >
                Student Recruitment and Management System
            </p>

        </div>
    );
}

/* ========================================================= */
/* REUSABLE STYLES */
/* ========================================================= */

const labelStyle = {
    display: "block",
    marginBottom: "7px",
    fontSize: "14px",
    fontWeight: "bold",
    color: "#334155"
};

const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#f8fafc"
};

const textareaStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    backgroundColor: "#f8fafc",
    resize: "vertical",
    fontFamily: "Arial, sans-serif"
};

export default Register;