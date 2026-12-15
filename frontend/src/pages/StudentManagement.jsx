
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8081";

function StudentManagement() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(`${API_URL}/students`);

      if (!Array.isArray(response.data)) {
        throw new Error("The backend did not return a student list.");
      }

      setStudents(response.data);
    } catch (err) {
      console.error("Unable to load students:", err);
      console.error("HTTP status:", err.response?.status);
      console.error("Backend response:", err.response?.data);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load student records."
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter((student) => {
    const text = [
      student.studentId,
      student.firstName,
      student.lastName,
      student.email,
      student.registrationNumber,
      student.approvalStatus,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return text.includes(search.toLowerCase().trim());
  });

  const pendingCount = students.filter(
    (student) => student.approvalStatus === "PENDING"
  ).length;

  const approvedCount = students.filter(
    (student) => student.approvalStatus === "APPROVED"
  ).length;

  const rejectedCount = students.filter(
    (student) => student.approvalStatus === "REJECTED"
  ).length;

  const statusStyle = (status) => {
    switch (status) {
      case "APPROVED":
        return {
          background: "#dcfce7",
          color: "#166534",
          dot: "#16a34a",
        };
      case "REJECTED":
        return {
          background: "#fee2e2",
          color: "#991b1b",
          dot: "#dc2626",
        };
      default:
        return {
          background: "#fef3c7",
          color: "#92400e",
          dot: "#d97706",
        };
    }
  };

  const initials = (student) =>
    `${student.firstName?.[0] || ""}${student.lastName?.[0] || ""}`
      .toUpperCase() || "S";

  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>
          <div style={styles.brandIcon}>C</div>
          <div>
            <div style={styles.brandName}>CampusConnect</div>
            <div style={styles.brandSubtitle}>ADMINISTRATION</div>
          </div>
        </div>

        <div style={styles.navLabel}>WORKSPACE</div>

        <button
          style={styles.navItem}
          onClick={() => navigate("/admin/dashboard")}
        >
          <span style={styles.navIcon}>▦</span>
          Dashboard
        </button>

        <button
          style={styles.navItem}
          onClick={() => navigate("/student-approval")}
        >
          <span style={styles.navIcon}>✓</span>
          Student Approval
        </button>

        <button style={styles.activeNavItem}>
          <span style={styles.navIcon}>♙</span>
          Student Management
          <span style={styles.activeIndicator} />
        </button>

        <div style={styles.navLabel}>QUICK ACCESS</div>

        <button
          style={styles.navItem}
          onClick={() => navigate("/job")}
        >
          <span style={styles.navIcon}>▤</span>
          Jobs
        </button>

        <button
          style={styles.navItem}
          onClick={() => navigate("/my-applications")}
        >
          <span style={styles.navIcon}>▣</span>
          Applications
        </button>

        <div style={styles.sidebarBottom}>
          <div style={styles.helpCard}>
            <div style={styles.helpIcon}>i</div>
            <strong>Need assistance?</strong>
            <p>Manage student records from this workspace.</p>
          </div>

          <button
            style={styles.logoutButton}
            onClick={() => {
              sessionStorage.removeItem("adminCredentials");
              localStorage.removeItem("admin");
              navigate("/admin-login");
            }}
          >
            <span style={styles.navIcon}>↪</span>
            Logout
          </button>
        </div>
      </aside>

      <main style={styles.main}>
        <header style={styles.topbar}>
          <div>
            <div style={styles.breadcrumb}>Workspace / Students</div>
            <div style={styles.topbarTitle}>Student Management</div>
          </div>

          <div style={styles.adminChip}>
            <div style={styles.adminAvatar}>A</div>
            <div>
              <div style={styles.adminName}>Administrator</div>
              <div style={styles.adminRole}>Portal Management</div>
            </div>
          </div>
        </header>

        <section style={styles.content}>
          <div style={styles.hero}>
            <div style={styles.heroText}>
              <div style={styles.eyebrow}>STUDENT DIRECTORY</div>
              <h1 style={styles.heroTitle}>Manage your students</h1>
              <p style={styles.heroDescription}>
                View registered students, search their details, and monitor
                their account approval status in one place.
              </p>

              <div style={styles.heroActions}>
                <button
                  style={styles.heroButton}
                  onClick={() => navigate("/student-approval")}
                >
                  Review Pending Students <span>→</span>
                </button>
                <button
                  style={styles.refreshButton}
                  onClick={loadStudents}
                  disabled={loading}
                >
                  {loading ? "Loading..." : "↻ Refresh Data"}
                </button>
              </div>
            </div>

            <div style={styles.heroGraphic}>
              <div style={styles.graphicCircle}>
                <div style={styles.graphicInner}>
                  <div style={styles.graphicPeople}>♙ ♙</div>
                  <div style={styles.graphicPeopleSmall}>♙ ♙ ♙</div>
                </div>
              </div>
              <div style={styles.graphicBadge}>
                <span style={styles.graphicBadgeDot} />
                Student Directory
              </div>
            </div>
          </div>

          <div style={styles.sectionHeading}>
            <div>
              <h2 style={styles.sectionTitle}>Overview</h2>
              <p style={styles.sectionSubtitle}>
                A summary of registered student accounts.
              </p>
            </div>
            <div style={styles.liveLabel}>
              <span style={styles.liveDot} />
              {loading ? "Updating..." : "Directory"}
            </div>
          </div>

          <section style={styles.stats}>
            <StatCard
              icon="♙"
              label="Total Students"
              value={students.length}
              detail="All registered accounts"
              color="#2563eb"
              tint="#eff6ff"
            />
            <StatCard
              icon="◷"
              label="Pending Accounts"
              value={pendingCount}
              detail="Awaiting approval"
              color="#d97706"
              tint="#fffbeb"
            />
            <StatCard
              icon="✓"
              label="Approved Accounts"
              value={approvedCount}
              detail="Approved students"
              color="#16a34a"
              tint="#f0fdf4"
            />
            <StatCard
              icon="×"
              label="Rejected Accounts"
              value={rejectedCount}
              detail="Rejected registrations"
              color="#dc2626"
              tint="#fef2f2"
            />
          </section>

          <section style={styles.tableCard}>
            <div style={styles.tableHeader}>
              <div>
                <h2 style={styles.tableTitle}>Registered Students</h2>
                <p style={styles.tableSubtitle}>
                  Browse and search the student directory.
                </p>
              </div>

              <div style={styles.resultCount}>
                {filteredStudents.length}{" "}
                {filteredStudents.length === 1 ? "student" : "students"}
              </div>
            </div>

            <div style={styles.toolbar}>
              <div style={styles.searchWrap}>
                <span style={styles.searchIcon}>⌕</span>
                <input
                  type="text"
                  placeholder="Search name, email, ID, registration number..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  style={styles.search}
                />
                {search && (
                  <button
                    style={styles.clearSearch}
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>

              <button
                style={styles.secondaryButton}
                onClick={loadStudents}
                disabled={loading}
              >
                ↻ Refresh
              </button>

              <button
                style={styles.primaryButton}
                onClick={() => navigate("/student-approval")}
              >
                Review Approvals →
              </button>
            </div>

            {loading && (
              <div style={styles.messageBox}>
                <div style={styles.spinner} />
                <p>Loading student records...</p>
              </div>
            )}

            {!loading && error && (
              <div style={styles.errorBox}>
                <div style={styles.errorIcon}>!</div>
                <h3>Unable to load students</h3>
                <p>{error}</p>
                <button style={styles.primaryButton} onClick={loadStudents}>
                  Try Again
                </button>
              </div>
            )}

            {!loading && !error && filteredStudents.length === 0 && (
              <div style={styles.messageBox}>
                <div style={styles.emptyIcon}>♙</div>
                <h3 style={styles.emptyTitle}>
                  {students.length === 0
                    ? "No student records yet"
                    : "No matching students"}
                </h3>
                <p style={styles.emptyDescription}>
                  {students.length === 0
                    ? "Registered student accounts will appear here."
                    : "Try a different name, email, ID, or status."}
                </p>
                {search && (
                  <button
                    style={styles.secondaryButton}
                    onClick={() => setSearch("")}
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}

            {!loading && !error && filteredStudents.length > 0 && (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>STUDENT</th>
                      <th style={styles.th}>REGISTRATION NO.</th>
                      <th style={styles.th}>EMAIL ADDRESS</th>
                      <th style={styles.th}>PROFILE</th>
                      <th style={styles.th}>ACCOUNT STATUS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredStudents.map((student) => {
                      const status = statusStyle(student.approvalStatus);
                      const percentage = Math.min(
                        100,
                        Math.max(0, Number(student.profilePercentage) || 0)
                      );

                      return (
                        <tr key={student.studentId} style={styles.tableRow}>
                          <td style={styles.td}>
                            <div style={styles.studentCell}>
                              <div style={styles.studentAvatar}>
                                {initials(student)}
                              </div>
                              <div style={styles.studentInfo}>
                                <strong style={styles.studentName}>
                                  {[student.firstName, student.lastName]
                                    .filter(Boolean)
                                    .join(" ") || "Unnamed Student"}
                                </strong>
                                <span style={styles.studentId}>
                                  ID: {student.studentId ?? "—"}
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
                            <span style={styles.email}>
                              {student.email || "—"}
                            </span>
                          </td>

                          <td style={styles.td}>
                            <div style={styles.profileCell}>
                              <div style={styles.profileTop}>
                                <span>{percentage}%</span>
                              </div>
                              <div style={styles.progressTrack}>
                                <div
                                  style={{
                                    ...styles.progressFill,
                                    width: `${percentage}%`,
                                  }}
                                />
                              </div>
                            </div>
                          </td>

                          <td style={styles.td}>
                            <span
                              style={{
                                ...styles.statusBadge,
                                background: status.background,
                                color: status.color,
                              }}
                            >
                              <span
                                style={{
                                  ...styles.statusDot,
                                  background: status.dot,
                                }}
                              />
                              {student.approvalStatus || "UNKNOWN"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {!loading && !error && filteredStudents.length > 0 && (
              <div style={styles.tableFooter}>
                <span>
                  Showing {filteredStudents.length} of {students.length}{" "}
                  student records
                </span>
                <span>Student Recruitment Portal</span>
              </div>
            )}
          </section>

          <footer style={styles.footer}>
            © {new Date().getFullYear()} CampusConnect · Student Recruitment
            and Management System
          </footer>
        </section>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, detail, color, tint }) {
  return (
    <div style={styles.statCard}>
      <div style={styles.statTop}>
        <div style={{ ...styles.statIcon, color, background: tint }}>
          {icon}
        </div>
        <span style={styles.statLabel}>{label}</span>
      </div>
      <div style={styles.statValue}>{value}</div>
      <div style={styles.statDetail}>{detail}</div>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    background: "#f5f7fc",
    color: "#17233d",
    fontFamily: "Inter, Segoe UI, Arial, sans-serif",
  },
  sidebar: {
    width: "248px",
    minWidth: "220px",
    background: "#111b35",
    color: "#e2e8f0",
    padding: "25px 16px 18px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "11px",
    padding: "0 8px 32px",
  },
  brandIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #60a5fa, #6366f1)",
    color: "white",
    fontSize: "23px",
    fontWeight: 800,
  },
  brandName: { color: "white", fontSize: "16px", fontWeight: 800 },
  brandSubtitle: {
    fontSize: "9px",
    letterSpacing: "1.8px",
    color: "#94a3b8",
    marginTop: "4px",
  },
  navLabel: {
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "1.5px",
    color: "#8190ad",
    padding: "0 12px",
    margin: "0 0 12px",
  },
  navItem: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    position: "relative",
    padding: "12px",
    marginBottom: "5px",
    border: "none",
    borderRadius: "9px",
    background: "transparent",
    color: "#b9c5dc",
    fontSize: "13px",
    fontWeight: 600,
    textAlign: "left",
    cursor: "pointer",
  },
  activeNavItem: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    position: "relative",
    padding: "12px",
    marginBottom: "5px",
    border: "none",
    borderRadius: "9px",
    background: "#25365a",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: 700,
    textAlign: "left",
    cursor: "pointer",
  },
  activeIndicator: {
    position: "absolute",
    right: "0",
    top: "10px",
    bottom: "10px",
    width: "3px",
    borderRadius: "5px",
    background: "#60a5fa",
  },
  navIcon: {
    width: "19px",
    textAlign: "center",
    fontSize: "17px",
  },
  sidebarBottom: { marginTop: "auto", paddingTop: "28px" },
  helpCard: {
    padding: "15px",
    marginBottom: "16px",
    border: "1px solid #2c3a59",
    borderRadius: "12px",
    background: "#192642",
    fontSize: "12px",
  },
  helpIcon: {
    width: "23px",
    height: "23px",
    display: "grid",
    placeItems: "center",
    borderRadius: "7px",
    background: "#33496f",
    color: "#bfdbfe",
    fontWeight: 800,
    marginBottom: "12px",
  },
  helpCard : { color: "#9eacc6", lineHeight: 1.6, marginBottom: 0 },
  logoutButton: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px",
    border: "1px solid #35415d",
    borderRadius: "9px",
    background: "transparent",
    color: "#e2e8f0",
    cursor: "pointer",
    fontSize: "13px",
  },
  main: { flex: 1, minWidth: 0 },
  topbar: {
    minHeight: "80px",
    padding: "15px 32px",
    background: "#ffffff",
    borderBottom: "1px solid #e8edf5",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    flexWrap: "wrap",
  },
  breadcrumb: { color: "#94a3b8", fontSize: "11px", marginBottom: "5px" },
  topbarTitle: { fontSize: "18px", fontWeight: 800, color: "#17233d" },
  adminChip: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "7px 12px 7px 7px",
    border: "1px solid #e8edf5",
    borderRadius: "12px",
  },
  adminAvatar: {
    width: "35px",
    height: "35px",
    display: "grid",
    placeItems: "center",
    borderRadius: "10px",
    background: "#e0e7ff",
    color: "#4338ca",
    fontWeight: 800,
  },
  adminName: { fontSize: "12px", fontWeight: 800 },
  adminRole: { fontSize: "10px", color: "#94a3b8", marginTop: "3px" },
  content: { padding: "28px 32px", maxWidth: "1600px", margin: "0 auto" },
  hero: {
    position: "relative",
    overflow: "hidden",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "24px",
    padding: "30px 34px",
    borderRadius: "20px",
    background: "linear-gradient(120deg, #1d4ed8 0%, #4338ca 60%, #6366f1 100%)",
    color: "white",
    boxShadow: "0 12px 30px rgba(49, 75, 180, 0.17)",
  },
  heroText: { maxWidth: "660px", position: "relative", zIndex: 1 },
  eyebrow: {
    fontSize: "10px",
    letterSpacing: "2px",
    fontWeight: 800,
    color: "#bfdbfe",
    marginBottom: "13px",
  },
  heroTitle: {
    fontSize: "clamp(25px, 3vw, 34px)",
    lineHeight: 1.2,
    letterSpacing: "-0.8px",
    margin: "0 0 12px",
  },
  heroDescription: {
    maxWidth: "600px",
    color: "#dbeafe",
    fontSize: "13px",
    lineHeight: 1.8,
    margin: "0 0 22px",
  },
  heroActions: { display: "flex", gap: "10px", flexWrap: "wrap" },
  heroButton: {
    padding: "12px 15px",
    display: "flex",
    gap: "12px",
    alignItems: "center",
    border: "none",
    borderRadius: "9px",
    background: "white",
    color: "#3730a3",
    fontWeight: 800,
    cursor: "pointer",
  },
  refreshButton: {
    padding: "12px 15px",
    border: "1px solid rgba(255,255,255,0.4)",
    borderRadius: "9px",
    background: "rgba(255,255,255,0.1)",
    color: "white",
    fontWeight: 700,
    cursor: "pointer",
  },
  heroGraphic: {
    width: "180px",
    minWidth: "130px",
    height: "160px",
    position: "relative",
    display: "grid",
    placeItems: "center",
  },
  graphicCircle: {
    width: "145px",
    height: "145px",
    borderRadius: "50%",
    display: "grid",
    placeItems: "center",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.25)",
  },
  graphicInner: {
    width: "105px",
    height: "105px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "8px",
    borderRadius: "28px",
    background: "rgba(255,255,255,0.14)",
    fontSize: "27px",
  },
  graphicPeople: { letterSpacing: "3px" },
  graphicPeopleSmall: { fontSize: "19px", letterSpacing: "2px" },
  graphicBadge: {
    position: "absolute",
    right: "-4px",
    bottom: "0",
    padding: "9px 11px",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "10px",
    background: "#ffffff",
    color: "#334155",
    display: "flex",
    alignItems: "center",
    gap: "7px",
    fontSize: "10px",
    fontWeight: 800,
    whiteSpace: "nowrap",
  },
  graphicBadgeDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#22c55e",
  },
  sectionHeading: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
    margin: "28px 0 16px",
  },
  sectionTitle: { fontSize: "18px", margin: "0 0 6px", fontWeight: 800 },
  sectionSubtitle: { color: "#8490a5", fontSize: "12px", margin: 0 },
  liveLabel: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    padding: "7px 11px",
    border: "1px solid #e2e8f0",
    borderRadius: "20px",
    background: "white",
    color: "#64748b",
    fontSize: "11px",
    fontWeight: 700,
  },
  liveDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#22c55e",
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginBottom: "26px",
  },
  statCard: {
    minWidth: 0,
    padding: "20px",
    border: "1px solid #e9edf5",
    borderRadius: "15px",
    background: "#ffffff",
    boxShadow: "0 4px 14px rgba(15,23,42,0.025)",
  },
  statTop: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "18px",
  },
  statIcon: {
    width: "37px",
    height: "37px",
    display: "grid",
    placeItems: "center",
    borderRadius: "11px",
    fontSize: "19px",
    fontWeight: 800,
  },
  statLabel: { fontSize: "12px", color: "#64748b", fontWeight: 700 },
  statValue: {
    color: "#17233d",
    fontSize: "30px",
    fontWeight: 800,
    letterSpacing: "-1px",
  },
  statDetail: { color: "#94a3b8", fontSize: "11px", marginTop: "6px" },
  tableCard: {
    overflow: "hidden",
    border: "1px solid #e9edf5",
    borderRadius: "16px",
    background: "white",
    boxShadow: "0 4px 18px rgba(15,23,42,0.03)",
  },
  tableHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "15px",
    flexWrap: "wrap",
    padding: "23px 24px 18px",
  },
  tableTitle: { margin: 0, fontSize: "17px", fontWeight: 800 },
  tableSubtitle: { margin: "6px 0 0", color: "#94a3b8", fontSize: "12px" },
  resultCount: {
    padding: "7px 11px",
    borderRadius: "8px",
    background: "#f1f5f9",
    color: "#475569",
    fontSize: "11px",
    fontWeight: 800,
  },
  toolbar: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    padding: "0 24px 20px",
  },
  searchWrap: {
    flex: "1 1 260px",
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: "0 12px",
    border: "1px solid #dfe6f0",
    borderRadius: "9px",
    background: "#fbfcff",
  },
  searchIcon: { fontSize: "23px", color: "#94a3b8" },
  search: {
    width: "100%",
    minWidth: 0,
    padding: "12px 0",
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#17233d",
    fontSize: "12px",
  },
  clearSearch: {
    border: "none",
    background: "transparent",
    color: "#64748b",
    fontSize: "20px",
    cursor: "pointer",
  },
  secondaryButton: {
    padding: "11px 14px",
    border: "1px solid #dfe6f0",
    borderRadius: "9px",
    background: "white",
    color: "#475569",
    fontSize: "12px",
    fontWeight: 700,
    cursor: "pointer",
  },
  primaryButton: {
    padding: "11px 14px",
    border: "none",
    borderRadius: "9px",
    background: "#3158d8",
    color: "white",
    fontSize: "12px",
    fontWeight: 800,
    cursor: "pointer",
  },
  tableWrapper: { width: "100%", overflowX: "auto" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
    whiteSpace: "nowrap",
  },
  th: {
    padding: "14px 22px",
    borderTop: "1px solid #edf1f7",
    borderBottom: "1px solid #edf1f7",
    background: "#f8faff",
    color: "#8792a7",
    fontSize: "10px",
    fontWeight: 800,
    letterSpacing: "0.7px",
  },
  td: {
    padding: "16px 22px",
    borderBottom: "1px solid #edf1f7",
    fontSize: "12px",
    color: "#475569",
  },
  tableRow: { background: "white" },
  studentCell: { display: "flex", alignItems: "center", gap: "11px" },
  studentAvatar: {
    width: "39px",
    height: "39px",
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    borderRadius: "12px",
    background: "#e8edff",
    color: "#4338ca",
    fontSize: "12px",
    fontWeight: 800,
  },
  studentInfo: { display: "flex", flexDirection: "column", gap: "5px" },
  studentName: { color: "#26334d", fontSize: "12px" },
  studentId: { color: "#94a3b8", fontSize: "10px" },
  registration: { color: "#475569", fontWeight: 700 },
  email: { color: "#64748b" },
  profileCell: { width: "90px" },
  profileTop: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "7px",
    fontSize: "11px",
    fontWeight: 800,
    color: "#475569",
  },
  progressTrack: {
    width: "85px",
    height: "5px",
    borderRadius: "5px",
    background: "#e9eef7",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: "5px",
    background: "linear-gradient(90deg, #3b82f6, #6366f1)",
  },
  statusBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    padding: "7px 10px",
    borderRadius: "20px",
    fontSize: "10px",
    fontWeight: 800,
  },
  statusDot: { width: "6px", height: "6px", borderRadius: "50%" },
  messageBox: {
    minHeight: "220px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "28px",
    textAlign: "center",
    color: "#64748b",
  },
  spinner: {
    width: "27px",
    height: "27px",
    border: "3px solid #dbeafe",
    borderTop: "3px solid #3158d8",
    borderRadius: "50%",
    marginBottom: "10px",
  },
  emptyIcon: {
    width: "54px",
    height: "54px",
    display: "grid",
    placeItems: "center",
    borderRadius: "17px",
    background: "#eef2ff",
    color: "#4f46e5",
    fontSize: "28px",
    marginBottom: "12px",
  },
  emptyTitle: { margin: "0 0 7px", fontSize: "15px", color: "#334155" },
  emptyDescription: {
    margin: "0 0 16px",
    fontSize: "12px",
    color: "#94a3b8",
  },
  errorBox: {
    padding: "35px 20px",
    textAlign: "center",
    color: "#991b1b",
    background: "#fffafa",
  },
  errorIcon: {
    width: "35px",
    height: "35px",
    display: "grid",
    placeItems: "center",
    margin: "0 auto 12px",
    borderRadius: "50%",
    background: "#fee2e2",
    fontWeight: 900,
  },
  tableFooter: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "10px",
    padding: "15px 22px",
    color: "#94a3b8",
    fontSize: "10px",
  },
  footer: {
    padding: "22px 0 4px",
    textAlign: "center",
    color: "#9aa5b8",
    fontSize: "11px",
  },
};

export default StudentManagement;
