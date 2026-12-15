
// src/pages/StudentApproval.jsx

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8081";

function StudentApproval() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [rejectingStudentId, setRejectingStudentId] = useState(null);
  const [rejectionRemarks, setRejectionRemarks] = useState("");

  const getAdminAuth = () => {
    try {
      const credentials = JSON.parse(
        sessionStorage.getItem("adminCredentials") || "null"
      );

      if (credentials?.email && credentials?.password) {
        return {
          username: credentials.email,
          password: credentials.password,
        };
      }
    } catch (err) {
      console.error("Unable to read administrator credentials:", err);
    }

    return null;
  };

  const getAdminData = () => {
    try {
      return JSON.parse(localStorage.getItem("admin") || "null");
    } catch (err) {
      console.error("Unable to read administrator information:", err);
      return null;
    }
  };

  const loadPendingStudents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const auth = getAdminAuth();

      if (!auth) {
        setStudents([]);
        setError("Administrator session is missing. Please log in again.");
        return;
      }

      const response = await axios.get(
        `${API_URL}/admins/students/pending`,
        {
          auth,
          headers: { Accept: "application/json" },
        }
      );

      let studentList = response.data;

      if (typeof studentList === "string") {
        try {
          studentList = JSON.parse(studentList);
        } catch {
          throw new Error("The backend returned invalid JSON.");
        }
      }

      if (
        !Array.isArray(studentList) &&
        Array.isArray(studentList?.students)
      ) {
        studentList = studentList.students;
      }

      if (!Array.isArray(studentList)) {
        throw new Error("The backend response is not a student array.");
      }

      setStudents(
        studentList.filter(
          (student) =>
            String(student?.approvalStatus || "")
              .trim()
              .toUpperCase() === "PENDING"
        )
      );
    } catch (err) {
      console.error("Failed to load pending students:", err);
      console.error("Backend response:", err.response?.data);
      setStudents([]);

      if (err.response?.status === 401) {
        setError("Authentication failed. Please log in again.");
      } else if (err.response?.status === 403) {
        setError("Access denied. Check your Spring Security configuration.");
      } else {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load pending students."
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!getAdminData() || !getAdminAuth()) {
      setLoading(false);
      setError("Please log in again to access student approvals.");
      return;
    }

    loadPendingStudents();
  }, [loadPendingStudents]);

  const approveStudent = async (studentId) => {
    if (!window.confirm("Are you sure you want to approve this student?")) {
      return;
    }

    const auth = getAdminAuth();
    const admin = getAdminData();

    if (!auth || !admin?.adminId) {
      setError("Administrator session is missing. Please log in again.");
      return;
    }

    setProcessingId(studentId);
    setError("");
    setMessage("");

    try {
      await axios.put(
        `${API_URL}/admins/students/${studentId}/approve/${admin.adminId}`,
        null,
        { auth }
      );

      setMessage(`Student ID ${studentId} was approved successfully.`);
      await loadPendingStudents();
    } catch (err) {
      console.error("Failed to approve student:", err);
      setError(
        err.response?.data?.message ||
          `Unable to approve student. HTTP status: ${
            err.response?.status || "unknown"
          }`
      );
    } finally {
      setProcessingId(null);
    }
  };

  const rejectStudent = async (studentId) => {
    const remarks = rejectionRemarks.trim();

    if (!remarks) {
      setError("Please enter a reason for rejecting this student.");
      return;
    }

    const auth = getAdminAuth();
    const admin = getAdminData();

    if (!auth || !admin?.adminId) {
      setError("Administrator session is missing. Please log in again.");
      return;
    }

    setProcessingId(studentId);
    setError("");
    setMessage("");

    try {
      await axios.put(
        `${API_URL}/admins/students/${studentId}/reject/${admin.adminId}`,
        null,
        {
          auth,
          params: { rejectionRemarks: remarks },
        }
      );

      setMessage(`Student ID ${studentId} was rejected successfully.`);
      setRejectingStudentId(null);
      setRejectionRemarks("");
      await loadPendingStudents();
    } catch (err) {
      console.error("Failed to reject student:", err);
      setError(
        err.response?.data?.message ||
          `Unable to reject student. HTTP status: ${
            err.response?.status || "unknown"
          }`
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");
    sessionStorage.removeItem("adminCredentials");
    navigate("/admin-login");
  };

  const admin = getAdminData();

  return (
    <main style={styles.app}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>
          <div style={styles.brandIcon}>S</div>
          <div>
            <strong style={styles.brandName}>CampusConnect</strong>
            <span style={styles.brandCaption}>ADMIN PORTAL</span>
          </div>
        </div>

        <p style={styles.navLabel}>WORKSPACE</p>

        <button
          type="button"
          style={styles.navItem}
          onClick={() => navigate("/admin/dashboard")}
        >
          <span style={styles.navIcon}>▦</span>
          Dashboard
        </button>

        <button
          type="button"
          style={{ ...styles.navItem, ...styles.activeNav }}
          onClick={() => navigate("/student-approval")}
        >
          <span style={styles.navIcon}>✓</span>
          Student Approval
          <span style={styles.navCount}>{students.length}</span>
        </button>

        <button
          type="button"
          style={styles.navItem}
          onClick={() => navigate("/student-management")}
        >
          <span style={styles.navIcon}>♙</span>
          Student Management
        </button>

        <div style={styles.sidebarBottom}>
          <div style={styles.adminProfile}>
            <div style={styles.avatar}>
              {(admin?.name || admin?.email || "A")
                .charAt(0)
                .toUpperCase()}
            </div>
            <div style={styles.adminInfo}>
              <strong style={styles.adminName}>
                {admin?.name || "Administrator"}
              </strong>
              <span style={styles.adminEmail}>
                {admin?.email || "Admin account"}
              </span>
            </div>
          </div>

          <button
            type="button"
            style={styles.sidebarLogout}
            onClick={handleLogout}
          >
            ↪ &nbsp; Log out
          </button>
        </div>
      </aside>

      <section style={styles.main}>
        <header style={styles.topbar}>
          <div>
            <p style={styles.breadcrumb}>Workspace / Students</p>
            <h1 style={styles.pageTitle}>Student Approval</h1>
          </div>

          <button
            type="button"
            style={styles.refreshButton}
            onClick={loadPendingStudents}
            disabled={loading}
          >
            <span style={styles.refreshIcon}>↻</span>
            {loading ? "Refreshing..." : "Refresh list"}
          </button>
        </header>

        <div style={styles.intro}>
          <div>
            <h2 style={styles.introTitle}>Review student registrations</h2>
            <p style={styles.introText}>
              Verify new placement registrations and decide which students
              can proceed.
            </p>
          </div>
          <div style={styles.introIllustration}>✓</div>
        </div>

        <section style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#eef2ff", color: "#4f46e5" }}>
              ♙
            </div>
            <div>
              <p style={styles.statLabel}>Pending approvals</p>
              <strong style={styles.statValue}>
                {loading ? "—" : students.length}
              </strong>
              <p style={styles.statHint}>Awaiting review</p>
            </div>
          </div>

          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, background: "#dcfce7", color: "#15803d" }}>
              ✓
            </div>
            <div>
              <p style={styles.statLabel}>Action required</p>
              <strong style={styles.statValue}>
                {loading ? "—" : students.length}
              </strong>
              <p style={styles.statHint}>Students to review</p>
            </div>
          </div>
        </section>

        {message && (
          <div style={styles.success} role="status">
            <span>✓</span> {message}
            <button
              type="button"
              style={styles.dismiss}
              onClick={() => setMessage("")}
            >
              ×
            </button>
          </div>
        )}

        {error && (
          <div style={styles.error} role="alert">
            <div>
              <strong>Something needs your attention</strong>
              <p style={{ margin: "5px 0 0" }}>{error}</p>
            </div>
            <button
              type="button"
              style={styles.tryButton}
              onClick={loadPendingStudents}
              disabled={loading}
            >
              Try again
            </button>
          </div>
        )}

        <section style={styles.tableCard}>
          <div style={styles.tableHeader}>
            <div>
              <h2 style={styles.tableTitle}>Pending student accounts</h2>
              <p style={styles.tableSubtitle}>
                Review the details before making a decision.
              </p>
            </div>
            <span style={styles.resultCount}>
              {students.length} {students.length === 1 ? "student" : "students"}
            </span>
          </div>

          {loading ? (
            <div style={styles.emptyState}>
              <div style={styles.loadingCircle} />
              <p>Loading student registrations...</p>
            </div>
          ) : students.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>✓</div>
              <h3 style={styles.emptyTitle}>
                {error ? "Students could not be loaded" : "All caught up!"}
              </h3>
              <p style={styles.emptyText}>
                {error
                  ? "Check the error message above and try again."
                  : "There are no pending student registrations right now."}
              </p>
              <button
                type="button"
                style={styles.refreshButton}
                onClick={loadPendingStudents}
              >
                Refresh list
              </button>
            </div>
          ) : (
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>STUDENT</th>
                    <th style={styles.th}>REGISTRATION NO.</th>
                    <th style={styles.th}>PROFILE</th>
                    <th style={styles.th}>STATUS</th>
                    <th style={styles.th}>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr key={student.studentId}>
                      <td style={styles.td}>
                        <div style={styles.studentCell}>
                          <div style={styles.studentAvatar}>
                            {(student.firstName || student.email || "S")
                              .charAt(0)
                              .toUpperCase()}
                          </div>
                          <div style={styles.studentInfo}>
                            <strong style={styles.studentName}>
                              {[student.firstName, student.lastName]
                                .filter(Boolean)
                                .join(" ") || "Unnamed student"}
                            </strong>
                            <span style={styles.studentEmail}>
                              {student.email || "No email"}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td style={styles.td}>
                        <span style={styles.registration}>
                          {student.registrationNumber || "—"}
                        </span>
                      </td>

                      <td style={styles.td}>
                        <div style={styles.profileCell}>
                          <div style={styles.progressTrack}>
                            <div
                              style={{
                                ...styles.progressFill,
                                width: `${Math.max(
                                  0,
                                  Math.min(
                                    100,
                                    Number(student.profilePercentage) || 0
                                  )
                                )}%`,
                              }}
                            />
                          </div>
                          <span style={styles.profilePercentage}>
                            {student.profilePercentage ?? 0}%
                          </span>
                        </div>
                      </td>

                      <td style={styles.td}>
                        <span style={styles.pendingBadge}>
                          <span style={styles.pendingDot} />
                          {student.approvalStatus || "PENDING"}
                        </span>
                      </td>

                      <td style={styles.td}>
                        <div style={styles.actionButtons}>
                          <button
                            type="button"
                            style={{
                              ...styles.approveButton,
                              opacity: processingId !== null ? 0.65 : 1,
                            }}
                            disabled={processingId !== null}
                            onClick={() => approveStudent(student.studentId)}
                          >
                            {processingId === student.studentId
                              ? "Working..."
                              : "✓ Approve"}
                          </button>

                          <button
                            type="button"
                            style={styles.rejectButton}
                            disabled={processingId !== null}
                            onClick={() => {
                              setRejectingStudentId(student.studentId);
                              setRejectionRemarks("");
                              setError("");
                              setMessage("");
                            }}
                          >
                            Reject
                          </button>
                        </div>

                        {rejectingStudentId === student.studentId && (
                          <div style={styles.rejectForm}>
                            <label
                              style={styles.rejectLabel}
                              htmlFor={`reason-${student.studentId}`}
                            >
                              Reason for rejection
                            </label>

                            <textarea
                              id={`reason-${student.studentId}`}
                              style={styles.textarea}
                              placeholder="Explain why this registration is rejected..."
                              value={rejectionRemarks}
                              onChange={(event) =>
                                setRejectionRemarks(event.target.value)
                              }
                              rows={3}
                              disabled={processingId !== null}
                            />

                            <div style={styles.actionButtons}>
                              <button
                                type="button"
                                style={styles.rejectButton}
                                disabled={processingId !== null}
                                onClick={() => rejectStudent(student.studentId)}
                              >
                                Confirm rejection
                              </button>

                              <button
                                type="button"
                                style={styles.cancelButton}
                                disabled={processingId !== null}
                                onClick={() => {
                                  setRejectingStudentId(null);
                                  setRejectionRemarks("");
                                }}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <footer style={styles.tableFooter}>
            <span>
              Showing {students.length} pending{" "}
              {students.length === 1 ? "registration" : "registrations"}
            </span>
            <span>Student Recruitment Portal</span>
          </footer>
        </section>
      </section>
    </main>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    background: "#f5f7fc",
    color: "#172554",
    fontFamily: "'Segoe UI', Arial, sans-serif",
  },
  sidebar: {
    width: "245px",
    flexShrink: 0,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    padding: "26px 16px 18px",
    background: "#ffffff",
    borderRight: "1px solid #e8edf5",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "11px",
    padding: "0 9px 30px",
  },
  brandIcon: {
    width: "40px",
    height: "40px",
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #4338ca, #818cf8)",
    color: "white",
    fontWeight: 800,
    fontSize: "22px",
  },
  brandName: { display: "block", fontSize: "15px", color: "#1e293b" },
  brandCaption: {
    display: "block",
    marginTop: "4px",
    color: "#94a3b8",
    fontSize: "9px",
    fontWeight: 800,
    letterSpacing: "1.5px",
  },
  navLabel: {
    margin: "4px 10px 12px",
    color: "#94a3b8",
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "1.5px",
  },
  navItem: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "13px 12px",
    marginBottom: "6px",
    border: "none",
    borderRadius: "10px",
    background: "transparent",
    color: "#64748b",
    textAlign: "left",
    fontSize: "12px",
    fontWeight: 650,
    cursor: "pointer",
  },
  activeNav: { background: "#eef2ff", color: "#4338ca" },
  navIcon: {
    width: "23px",
    textAlign: "center",
    fontSize: "18px",
  },
  navCount: {
    marginLeft: "auto",
    minWidth: "22px",
    padding: "3px 5px",
    borderRadius: "7px",
    background: "#ffffff",
    textAlign: "center",
    fontSize: "11px",
    fontWeight: 800,
  },
  sidebarBottom: {
    marginTop: "auto",
    paddingTop: "20px",
    borderTop: "1px solid #edf0f6",
  },
  adminProfile: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "0 5px 16px",
  },
  avatar: {
    width: "36px",
    height: "36px",
    display: "grid",
    placeItems: "center",
    borderRadius: "50%",
    background: "#e0e7ff",
    color: "#4338ca",
    fontWeight: 800,
  },
  adminInfo: { minWidth: 0 },
  adminName: {
    display: "block",
    color: "#334155",
    fontSize: "12px",
    overflowWrap: "anywhere",
  },
  adminEmail: {
    display: "block",
    color: "#94a3b8",
    fontSize: "10px",
    marginTop: "4px",
    overflowWrap: "anywhere",
  },
  sidebarLogout: {
    width: "100%",
    padding: "11px",
    border: "1px solid #fee2e2",
    borderRadius: "9px",
    background: "#fff7f7",
    color: "#dc2626",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
  },
  main: {
    flex: 1,
    minWidth: 0,
    padding: "30px",
  },
  topbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
    marginBottom: "26px",
  },
  breadcrumb: {
    margin: "0 0 8px",
    color: "#94a3b8",
    fontSize: "11px",
  },
  pageTitle: {
    margin: 0,
    color: "#172554",
    fontSize: "27px",
    letterSpacing: "-0.7px",
  },
  refreshButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "9px",
    padding: "11px 16px",
    border: "1px solid #dbe3f0",
    borderRadius: "10px",
    background: "#ffffff",
    color: "#334155",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
  },
  refreshIcon: { fontSize: "19px", color: "#4f46e5" },
  intro: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "18px",
    padding: "25px 28px",
    marginBottom: "22px",
    borderRadius: "17px",
    background:
      "linear-gradient(110deg, #312e81 0%, #4338ca 60%, #6366f1 100%)",
    color: "#ffffff",
    overflow: "hidden",
  },
  introTitle: { margin: "0 0 9px", fontSize: "19px" },
  introText: {
    maxWidth: "520px",
    margin: 0,
    color: "#e0e7ff",
    fontSize: "12px",
    lineHeight: 1.7,
  },
  introIllustration: {
    width: "64px",
    height: "64px",
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    border: "1px solid rgba(255,255,255,0.3)",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.13)",
    fontSize: "34px",
    fontWeight: 800,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginBottom: "22px",
  },
  statCard: {
    display: "flex",
    alignItems: "center",
    gap: "17px",
    padding: "20px",
    border: "1px solid #edf0f7",
    borderRadius: "15px",
    background: "#ffffff",
    boxShadow: "0 3px 12px rgba(30, 41, 99, 0.025)",
  },
  statIcon: {
    width: "47px",
    height: "47px",
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    borderRadius: "14px",
    fontSize: "23px",
  },
  statLabel: { margin: "0 0 5px", color: "#64748b", fontSize: "12px" },
  statValue: { color: "#172554", fontSize: "25px" },
  statHint: { margin: "4px 0 0", color: "#94a3b8", fontSize: "10px" },
  success: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "14px 16px",
    marginBottom: "17px",
    border: "1px solid #bbf7d0",
    borderRadius: "11px",
    background: "#f0fdf4",
    color: "#166534",
    fontSize: "12px",
  },
  dismiss: {
    marginLeft: "auto",
    border: "none",
    background: "transparent",
    color: "#166534",
    fontSize: "20px",
    cursor: "pointer",
  },
  error: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
    padding: "15px",
    marginBottom: "17px",
    border: "1px solid #fecaca",
    borderRadius: "11px",
    background: "#fff7f7",
    color: "#b91c1c",
    fontSize: "12px",
  },
  tryButton: {
    padding: "8px 12px",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    background: "#ffffff",
    color: "#b91c1c",
    fontWeight: 700,
    cursor: "pointer",
  },
  tableCard: {
    overflow: "hidden",
    border: "1px solid #edf0f7",
    borderRadius: "16px",
    background: "#ffffff",
    boxShadow: "0 3px 12px rgba(30, 41, 99, 0.025)",
  },
  tableHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
    padding: "23px 24px",
    borderBottom: "1px solid #edf0f7",
  },
  tableTitle: { margin: 0, fontSize: "16px", color: "#1e293b" },
  tableSubtitle: { margin: "7px 0 0", color: "#94a3b8", fontSize: "11px" },
  resultCount: {
    padding: "7px 11px",
    borderRadius: "8px",
    background: "#f1f5f9",
    color: "#475569",
    fontSize: "11px",
    fontWeight: 700,
  },
  tableWrap: { width: "100%", overflowX: "auto" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
    whiteSpace: "nowrap",
  },
  th: {
    padding: "14px 18px",
    background: "#fafbff",
    color: "#94a3b8",
    borderBottom: "1px solid #edf0f7",
    fontSize: "9px",
    letterSpacing: "0.8px",
    fontWeight: 800,
  },
  td: {
    padding: "17px 18px",
    borderBottom: "1px solid #f0f2f7",
    verticalAlign: "middle",
    fontSize: "11px",
    color: "#475569",
  },
  studentCell: { display: "flex", alignItems: "center", gap: "11px" },
  studentAvatar: {
    width: "37px",
    height: "37px",
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    borderRadius: "12px",
    background: "#eef2ff",
    color: "#4338ca",
    fontWeight: 800,
    fontSize: "14px",
  },
  studentInfo: { display: "grid", gap: "5px" },
  studentName: { color: "#1e293b", fontSize: "12px" },
  studentEmail: { color: "#94a3b8", fontSize: "10px" },
  registration: {
    display: "inline-block",
    padding: "6px 8px",
    borderRadius: "6px",
    background: "#f8fafc",
    color: "#475569",
    fontSize: "10px",
  },
  profileCell: { display: "flex", alignItems: "center", gap: "8px" },
  progressTrack: {
    width: "55px",
    height: "5px",
    overflow: "hidden",
    borderRadius: "8px",
    background: "#e2e8f0",
  },
  progressFill: {
    height: "100%",
    borderRadius: "8px",
    background: "#6366f1",
  },
  profilePercentage: { color: "#475569", fontSize: "10px" },
  pendingBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "7px 9px",
    borderRadius: "20px",
    background: "#fffbeb",
    color: "#b45309",
    fontSize: "9px",
    fontWeight: 800,
  },
  pendingDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#f59e0b",
  },
  actionButtons: { display: "flex", alignItems: "center", gap: "7px" },
  approveButton: {
    padding: "9px 11px",
    border: "none",
    borderRadius: "8px",
    background: "#16a34a",
    color: "#ffffff",
    fontSize: "10px",
    fontWeight: 750,
    cursor: "pointer",
  },
  rejectButton: {
    padding: "9px 11px",
    border: "1px solid #fee2e2",
    borderRadius: "8px",
    background: "#fff7f7",
    color: "#dc2626",
    fontSize: "10px",
    fontWeight: 750,
    cursor: "pointer",
  },
  rejectForm: {
    display: "grid",
    gap: "9px",
    minWidth: "230px",
    marginTop: "12px",
    padding: "12px",
    border: "1px solid #fee2e2",
    borderRadius: "10px",
    background: "#fffafa",
  },
  rejectLabel: { color: "#475569", fontSize: "11px", fontWeight: 700 },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    outlineColor: "#818cf8",
    fontFamily: "inherit",
    fontSize: "11px",
    whiteSpace: "normal",
  },
  cancelButton: {
    padding: "9px 11px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#ffffff",
    color: "#475569",
    fontSize: "10px",
    cursor: "pointer",
  },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "55px 20px",
    textAlign: "center",
    color: "#94a3b8",
    fontSize: "12px",
  },
  loadingCircle: {
    width: "28px",
    height: "28px",
    marginBottom: "10px",
    border: "3px solid #e0e7ff",
    borderTopColor: "#6366f1",
    borderRadius: "50%",
  },
  emptyIcon: {
    width: "54px",
    height: "54px",
    display: "grid",
    placeItems: "center",
    borderRadius: "18px",
    background: "#dcfce7",
    color: "#15803d",
    fontSize: "28px",
    fontWeight: 800,
  },
  emptyTitle: { margin: "16px 0 7px", color: "#334155", fontSize: "16px" },
  emptyText: { maxWidth: "330px", lineHeight: 1.7, margin: "0 0 18px" },
  tableFooter: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "10px",
    padding: "15px 22px",
    borderTop: "1px solid #edf0f7",
    color: "#94a3b8",
    fontSize: "10px",
  },
};

export default StudentApproval;
