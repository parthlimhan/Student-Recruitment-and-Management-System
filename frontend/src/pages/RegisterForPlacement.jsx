
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function RegisterForPlacement() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    const savedStudent = localStorage.getItem("student");

    if (!savedStudent) {
      setError("Please log in first.");
      return;
    }

    let student;

    try {
      student = JSON.parse(savedStudent);
    } catch (err) {
      console.error("Invalid student data in localStorage:", err);
      setError("Student login information is invalid. Please log in again.");
      return;
    }

    if (!student.studentId) {
      console.error("Student ID missing:", student);
      setError("Student ID was not found. Please log in again.");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    console.log("Placement registration started");
    console.log("Logged-in student:", student);
    console.log("Student ID:", student.studentId);

    try {
      const url =
        `http://localhost:8081/students/${student.studentId}/placement/register`;

      console.log("Sending POST request to:", url);

      const response = await axios.post(url);

      console.log("Placement registration successful");
      console.log("HTTP status:", response.status);
      console.log("Backend response:", response.data);

      setMessage(
        response.data?.message ||
        "Placement registration request submitted successfully."
      );
    } catch (err) {
      console.error("Placement registration failed:", err);
      console.error("HTTP status:", err.response?.status);
      console.error("Backend response:", err.response?.data);
      console.error("Error message:", err.message);

      const backendMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message;

      setError(
        backendMessage ||
        "Unable to register for placement. Please check the browser Console."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "24px" }}>
      <h2>Placement Registration</h2>

      <p>
        Register for placement to become eligible to apply for jobs.
        Your registration may need approval from the administrator.
      </p>

      {message && (
        <p style={{ color: "green" }}>{message}</p>
      )}

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}

      <button onClick={handleRegister} disabled={loading}>
        {loading ? "Submitting..." : "Register for Placement"}
      </button>

      <button
        onClick={() => navigate("/dashboard")}
        disabled={loading}
        style={{ marginLeft: "12px" }}
      >
        Back to Dashboard
      </button>
    </div>
  );
}

export default RegisterForPlacement;
