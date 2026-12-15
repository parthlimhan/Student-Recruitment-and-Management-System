
import React, { useEffect, useState } from "react";
import API from "../api/axiosConfig";

function InterviewManagement() {
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [scheduleData, setScheduleData] = useState({
        applicationId: "",
        interviewDate: "",
        interviewTime: "",
        interviewMode: "ONLINE",
        meetingLink: "",
        interviewLocation: "",
        interviewRound: "TECHNICAL",
        interviewerName: "",
        notes: ""
    });

    const [editingInterview, setEditingInterview] = useState(null);

    // Read the admin login credentials saved during login.
    const getAuthHeaders = () => {
        const credentials = JSON.parse(
            sessionStorage.getItem("adminCredentials") || "{}"
        );

        const username =
            credentials.username ||
            credentials.email ||
            credentials.adminEmail;

        if (username && credentials.password) {
            return {
                Authorization:
                    "Basic " +
                    window.btoa(`${username}:${credentials.password}`)
            };
        }

        return {};
    };

    const loadInterviews = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/interviews", {
                headers: getAuthHeaders()
            });

            setInterviews(response.data);
        } catch (err) {
            console.error("Error loading interviews:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load interviews. Please check your login and backend."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadInterviews();
    }, []);

    const handleScheduleChange = (e) => {
        setScheduleData({
            ...scheduleData,
            [e.target.name]: e.target.value
        });
    };

    const handleSchedule = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            const interview = {
                interviewDateTime:
                    `${scheduleData.interviewDate}T${scheduleData.interviewTime}`,
                interviewMode: scheduleData.interviewMode,
                meetingLink:
                    scheduleData.interviewMode === "ONLINE"
                        ? scheduleData.meetingLink
                        : null,
                interviewLocation:
                    scheduleData.interviewMode === "OFFLINE"
                        ? scheduleData.interviewLocation
                        : null,
                interviewRound: scheduleData.interviewRound,
                interviewerName: scheduleData.interviewerName,
                notes: scheduleData.notes
            };

            await API.post(
                `/interviews/application/${scheduleData.applicationId}`,
                interview,
                { headers: getAuthHeaders() }
            );

            setMessage("Interview scheduled successfully!");

            setScheduleData({
                applicationId: "",
                interviewDate: "",
                interviewTime: "",
                interviewMode: "ONLINE",
                meetingLink: "",
                interviewLocation: "",
                interviewRound: "TECHNICAL",
                interviewerName: "",
                notes: ""
            });

            loadInterviews();
        } catch (err) {
            console.error("Error scheduling interview:", err);
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Unable to schedule interview. Check the application ID and interview details."
            );
        }
    };

    const handleEdit = (interview) => {
        setEditingInterview({
            interviewId: interview.interviewId,
            interviewerName: interview.interviewerName || "",
            attendance: interview.attendance || "PENDING",
            feedback: interview.feedback || "",
            interviewResult: interview.interviewResult || "PENDING"
        });

        setMessage("");
        setError("");
    };

    const handleEditChange = (e) => {
        setEditingInterview({
            ...editingInterview,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdateDetails = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        try {
            await API.put(
                `/interviews/${editingInterview.interviewId}/details`,
                {
                    interviewerName: editingInterview.interviewerName,
                    attendance: editingInterview.attendance,
                    feedback: editingInterview.feedback,
                    interviewResult: editingInterview.interviewResult
                },
                { headers: getAuthHeaders() }
            );

            setMessage("Interview details updated successfully!");
            setEditingInterview(null);
            loadInterviews();
        } catch (err) {
            console.error("Error updating interview:", err);
            setError(
                err.response?.data?.message ||
                "Unable to update interview details."
            );
        }
    };

    const handleStatusChange = async (interviewId, status) => {
        setMessage("");
        setError("");

        try {
            await API.put(
                `/interviews/${interviewId}/status`,
                null,
                {
                    params: { status },
                    headers: getAuthHeaders()
                }
            );

            setMessage("Interview status updated successfully!");
            loadInterviews();
        } catch (err) {
            console.error("Error updating status:", err);
            setError(
                err.response?.data?.message ||
                "Unable to update interview status."
            );
        }
    };

    const styles = {
        page: {
            padding: "30px",
            background: "#f4f6f9",
            minHeight: "100vh",
            fontFamily: "Arial, sans-serif"
        },
        heading: {
            color: "#1e293b",
            marginBottom: "25px"
        },
        card: {
            background: "#fff",
            padding: "22px",
            borderRadius: "10px",
            marginBottom: "25px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.07)"
        },
        input: {
            width: "100%",
            padding: "10px",
            marginTop: "6px",
            marginBottom: "15px",
            border: "1px solid #cbd5e1",
            borderRadius: "6px",
            boxSizing: "border-box"
        },
        label: {
            fontWeight: "600",
            color: "#334155"
        },
        button: {
            padding: "10px 18px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginRight: "8px"
        },
        secondaryButton: {
            padding: "9px 15px",
            background: "#64748b",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
        },
        table: {
            width: "100%",
            borderCollapse: "collapse",
            background: "#fff"
        },
        cell: {
            padding: "12px",
            borderBottom: "1px solid #e2e8f0",
            textAlign: "left",
            fontSize: "14px"
        },
        message: {
            padding: "12px",
            background: "#dcfce7",
            color: "#166534",
            borderRadius: "6px",
            marginBottom: "15px"
        },
        error: {
            padding: "12px",
            background: "#fee2e2",
            color: "#991b1b",
            borderRadius: "6px",
            marginBottom: "15px"
        }
    };

    return (
        <div style={styles.page}>
            <h1 style={styles.heading}>Interview Management</h1>

            {message && <div style={styles.message}>{message}</div>}
            {error && <div style={styles.error}>{String(error)}</div>}

            {/* Schedule Interview */}
            <div style={styles.card}>
                <h2>Schedule New Interview</h2>

                <form onSubmit={handleSchedule}>
                    <label style={styles.label}>Application ID *</label>
                    <input
                        style={styles.input}
                        type="number"
                        name="applicationId"
                        value={scheduleData.applicationId}
                        onChange={handleScheduleChange}
                        required
                        min="1"
                        placeholder="Enter selected student's application ID"
                    />

                    <label style={styles.label}>Interview Date *</label>
                    <input
                        style={styles.input}
                        type="date"
                        name="interviewDate"
                        value={scheduleData.interviewDate}
                        onChange={handleScheduleChange}
                        required
                    />

                    <label style={styles.label}>Interview Time *</label>
                    <input
                        style={styles.input}
                        type="time"
                        name="interviewTime"
                        value={scheduleData.interviewTime}
                        onChange={handleScheduleChange}
                        required
                    />

                    <label style={styles.label}>Interview Round *</label>
                    <select
                        style={styles.input}
                        name="interviewRound"
                        value={scheduleData.interviewRound}
                        onChange={handleScheduleChange}
                        required
                    >
                        <option value="TECHNICAL">Technical</option>
                        <option value="HR">HR</option>
                        <option value="MANAGERIAL">Managerial</option>
                        <option value="FINAL">Final</option>
                    </select>

                    <label style={styles.label}>Interview Mode *</label>
                    <select
                        style={styles.input}
                        name="interviewMode"
                        value={scheduleData.interviewMode}
                        onChange={handleScheduleChange}
                    >
                        <option value="ONLINE">Online</option>
                        <option value="OFFLINE">Offline</option>
                    </select>

                    {scheduleData.interviewMode === "ONLINE" && (
                        <>
                            <label style={styles.label}>Meeting Link</label>
                            <input
                                style={styles.input}
                                type="url"
                                name="meetingLink"
                                value={scheduleData.meetingLink}
                                onChange={handleScheduleChange}
                                placeholder="https://meet.example.com/..."
                            />
                        </>
                    )}

                    {scheduleData.interviewMode === "OFFLINE" && (
                        <>
                            <label style={styles.label}>Interview Location</label>
                            <input
                                style={styles.input}
                                type="text"
                                name="interviewLocation"
                                value={scheduleData.interviewLocation}
                                onChange={handleScheduleChange}
                                placeholder="Enter interview location"
                            />
                        </>
                    )}

                    <label style={styles.label}>Interviewer Name</label>
                    <input
                        style={styles.input}
                        type="text"
                        name="interviewerName"
                        value={scheduleData.interviewerName}
                        onChange={handleScheduleChange}
                        placeholder="Enter interviewer name"
                    />

                    <label style={styles.label}>Notes</label>
                    <textarea
                        style={styles.input}
                        name="notes"
                        value={scheduleData.notes}
                        onChange={handleScheduleChange}
                        rows="3"
                        placeholder="Enter interview instructions or notes"
                    />

                    <button style={styles.button} type="submit">
                        Schedule Interview
                    </button>
                </form>
            </div>

            {/* All Interviews */}
            <div style={styles.card}>
                <h2>All Interviews</h2>

                <button
                    style={styles.button}
                    onClick={loadInterviews}
                    type="button"
                >
                    Refresh Interviews
                </button>

                {loading ? (
                    <p>Loading interviews...</p>
                ) : interviews.length === 0 ? (
                    <p>No interviews found.</p>
                ) : (
                    <div style={{ overflowX: "auto", marginTop: "20px" }}>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    {[
                                        "Interview ID",
                                        "Application ID",
                                        "Date & Time",
                                        "Round",
                                        "Mode",
                                        "Interviewer",
                                        "Attendance",
                                        "Result",
                                        "Status",
                                        "Actions"
                                    ].map((heading) => (
                                        <th key={heading} style={styles.cell}>
                                            {heading}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {interviews.map((item) => (
                                    <tr key={item.interviewId}>
                                        <td style={styles.cell}>
                                            {item.interviewId}
                                        </td>
                                        <td style={styles.cell}>
                                            {item.applicationId}
                                        </td>
                                        <td style={styles.cell}>
                                            {item.interviewDateTime
                                                ? item.interviewDateTime.replace("T", " ")
                                                : "Not provided"}
                                        </td>
                                        <td style={styles.cell}>
                                            {item.interviewRound || "Not provided"}
                                        </td>
                                        <td style={styles.cell}>
                                            {item.interviewMode}
                                        </td>
                                        <td style={styles.cell}>
                                            {item.interviewerName || "Not assigned"}
                                        </td>
                                        <td style={styles.cell}>
                                            {item.attendance || "PENDING"}
                                        </td>
                                        <td style={styles.cell}>
                                            {item.interviewResult || "PENDING"}
                                        </td>
                                        <td style={styles.cell}>
                                            {item.status}
                                        </td>
                                        <td style={styles.cell}>
                                            <button
                                                style={styles.button}
                                                type="button"
                                                onClick={() => handleEdit(item)}
                                            >
                                                Edit Details
                                            </button>

                                            <select
                                                style={{
                                                    ...styles.input,
                                                    minWidth: "130px"
                                                }}
                                                value={item.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        item.interviewId,
                                                        e.target.value
                                                    )
                                                }
                                            >
                                                <option value="SCHEDULED">
                                                    SCHEDULED
                                                </option>
                                                <option value="COMPLETED">
                                                    COMPLETED
                                                </option>
                                                <option value="CANCELLED">
                                                    CANCELLED
                                                </option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Edit Interview Details */}
            {editingInterview && (
                <div style={styles.card}>
                    <h2>
                        Update Interview #{editingInterview.interviewId}
                    </h2>

                    <form onSubmit={handleUpdateDetails}>
                        <label style={styles.label}>Interviewer Name</label>
                        <input
                            style={styles.input}
                            type="text"
                            name="interviewerName"
                            value={editingInterview.interviewerName}
                            onChange={handleEditChange}
                        />

                        <label style={styles.label}>Attendance</label>
                        <select
                            style={styles.input}
                            name="attendance"
                            value={editingInterview.attendance}
                            onChange={handleEditChange}
                        >
                            <option value="PENDING">Pending</option>
                            <option value="PRESENT">Present</option>
                            <option value="ABSENT">Absent</option>
                        </select>

                        <label style={styles.label}>Interview Result</label>
                        <select
                            style={styles.input}
                            name="interviewResult"
                            value={editingInterview.interviewResult}
                            onChange={handleEditChange}
                        >
                            <option value="PENDING">Pending</option>
                            <option value="SELECTED">Selected</option>
                            <option value="REJECTED">Rejected</option>
                            <option value="ON_HOLD">On Hold</option>
                        </select>

                        <label style={styles.label}>Feedback</label>
                        <textarea
                            style={styles.input}
                            name="feedback"
                            value={editingInterview.feedback}
                            onChange={handleEditChange}
                            rows="4"
                            placeholder="Enter interview feedback"
                        />

                        <button style={styles.button} type="submit">
                            Save Changes
                        </button>

                        <button
                            style={styles.secondaryButton}
                            type="button"
                            onClick={() => setEditingInterview(null)}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default InterviewManagement;
