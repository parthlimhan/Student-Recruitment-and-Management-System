
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8081";

const STATUSES = ["PENDING", "SHORTLISTED", "REJECTED", "SELECTED"];

function getAdminConfig() {
  const savedCredentials = sessionStorage.getItem("adminCredentials");

  if (!savedCredentials) {
    return {};
  }

  try {
    const credentials = JSON.parse(savedCredentials);

    if (credentials.email && credentials.password) {
      return {
        auth: {
          username: credentials.email,
          password: credentials.password,
        },
      };
    }
  } catch (error) {
    console.error("Unable to read admin credentials.");
  }

  return {};
}

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString();
}

function ApplicationManagement() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadApplications = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `${API_URL}/applications`,
        getAdminConfig()
      );

      const data = Array.isArray(response.data) ? response.data : [];
      setApplications(data);
    } catch (err) {
      console.error("Error loading applications:", err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        setError(
          "Access denied. Please log in again using your admin account."
        );
      } else {
        setError(
          "Unable to load applications. Check that the backend is running and GET /applications is available."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const admin = localStorage.getItem("admin");

    if (!admin) {
      navigate("/admin-login");
      return;
    }

    loadApplications();
  }, [navigate]);

  const updateStatus = async (applicationId, newStatus) => {
    if (!STATUSES.includes(newStatus)) {
      setError("Please select a valid application status.");
      return;
    }

    const application = applications.find(
      (item) => (item.applicationId ?? item.id) === applicationId
    );

    if (!application) return;

    const currentStatus = application.status ?? application.applicationStatus;

    if (currentStatus === newStatus) return;

    setUpdatingId(applicationId);
    setError("");
    setMessage("");

    try {
      await axios.put(
        `${API_URL}/applications/${applicationId}`,
        { status: newStatus },
        getAdminConfig()
      );

      setApplications((previous) =>
        previous.map((item) =>
          (item.applicationId ?? item.id) === applicationId
            ? { ...item, status: newStatus, applicationStatus: newStatus }
            : item
        )
      );

      setMessage(`Application #${applicationId} updated to ${newStatus}.`);
    } catch (err) {
      console.error("Error updating application:", err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        setError("Access denied. Please check your admin login.");
      } else {
        setError(
          err.response?.data?.message ||
            "Could not update the application status. Please try again."
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const logout = () => {
    localStorage.removeItem("admin");
    sessionStorage.removeItem("adminCredentials");
    navigate("/admin-login");
  };

  const filteredApplications = applications.filter((application) => {
    const id = application.applicationId ?? application.id ?? "";
    const studentId = application.studentId ?? "";
    const jobId = application.jobId ?? "";
    const company = application.companyName ?? "";
    const jobCode = application.jobCode ?? "";
    const status = application.status ?? application.applicationStatus ?? "";

    const searchText = [
      id,
      studentId,
      jobId,
      company,
      jobCode,
      status,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchText.includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "ALL" || status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const countStatus = (status) =>
    applications.filter(
      (application) =>
        (application.status ?? application.applicationStatus) === status
    ).length;

  const statusColor = (status) => {
    switch (status) {
      case "SHORTLISTED":
        return "#dbeafe";
      case "SELECTED":
        return "#dcfce7";
      case "REJECTED":
        return "#fee2e2";
      default:
        return "#fef3c7";
    }
  };

  const statusTextColor = (status) => {
    switch (status) {
      case "SHORTLISTED":
        return "#1d4ed8";
      case "SELECTED":
        return "#166534";
      case "REJECTED":
        return "#b91c1c";
      default:
        return "#92400e";
    }
  };

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <div style={styles.brand}>
          <div style={styles.brandIcon}>SC</div>
          <div>
            <h2 style={styles.brandTitle}>CampusConnect</h2>
            <p style={styles.brandSubtitle}>Admin Portal</p>
          </div>
        </div>

        <p style={styles.menuHeading}>MAIN MENU</p>

        <button
          style={styles.navButton}
          onClick={() => navigate("/admin/dashboard")}
        >
          ▦ <span>Dashboard</span>
        </button>

        <button
          style={styles.navButton}
          onClick={() => navigate("/student-approval")}
        >
          ✓ <span>Student Approval</span>
        </button>

        <button
          style={styles.navButton}
          onClick={() => navigate("/student-management")}
        >
          ♙ <span>Student Management</span>
        </button>

        <button
          style={styles.navButton}
          onClick={() => navigate("/admin/jobs")}
        >
          ▤ <span>Job Management</span>
        </button>

        <button style={styles.activeNavButton}>
          ▣ <span>Applications</span>
        </button>

        <div style={styles.sidebarBottom}>
          <p style={styles.adminLabel}>SIGNED IN AS</p>
          <p style={styles.adminName}>Administrator</p>
          <button style={styles.logoutButton} onClick={logout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>Application Management</h1>
            <p style={styles.subheading}>
              Review student job applications and manage their status.
            </p>
          </div>

          <button style={styles.refreshButton} onClick={loadApplications}>
            ↻ Refresh
          </button>
        </header>

        {error && <div style={styles.error}>{error}</div>}
        {message && <div style={styles.success}>{message}</div>}

        <section style={styles.statsGrid}>
          <StatCard title="Total Applications" value={applications.length} />
          <StatCard title="Pending" value={countStatus("PENDING")} />
          <StatCard title="Shortlisted" value={countStatus("SHORTLISTED")} />
          <StatCard title="Selected" value={countStatus("SELECTED")} />
          <StatCard title="Rejected" value={countStatus("REJECTED")} />
        </section>

        <section style={styles.panel}>
          <div style={styles.panelHeader}>
            <div>
              <h2 style={styles.panelTitle}>All Applications</h2>
              <p style={styles.panelSubtitle}>
                Search applications or filter them by status.
              </p>
            </div>

            <span style={styles.resultCount}>
              {filteredApplications.length} results
            </span>
          </div>

          <div style={styles.filters}>
            <input
              style={styles.searchInput}
              type="text"
              placeholder="Search by application ID, student ID, company..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              style={styles.statusFilter}
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="ALL">All statuses</option>
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div style={styles.emptyState}>Loading applications...</div>
          ) : filteredApplications.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>▣</div>
              <h3 style={styles.emptyTitle}>No applications found</h3>
              <p style={styles.emptyText}>
                Try another search or status filter.
              </p>
            </div>
          ) : (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Application ID</th>
                    <th style={styles.th}>Student ID</th>
                    <th style={styles.th}>Company</th>
                    <th style={styles.th}>Job Code</th>
                    <th style={styles.th}>Applied Date</th>
                    <th style={styles.th}>Current Status</th>
                    <th style={styles.th}>Update Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((application) => {
                    const id =
                      application.applicationId ?? application.id;
                    const status =
                      application.status ??
                      application.applicationStatus ??
                      "PENDING";

                    return (
                      <tr key={id}>
                        <td style={styles.td}>
                          <strong>#{id}</strong>
                        </td>
                        <td style={styles.td}>
                          {application.studentId ?? "—"}
                        </td>
                        <td style={styles.td}>
                          <strong>
                            {application.companyName || "Company not provided"}
                          </strong>
                        </td>
                        <td style={styles.td}>
                          {application.jobCode || application.jobId || "—"}
                        </td>
                        <td style={styles.td}>
                          {formatDate(
                            application.appliedAt ??
                              application.applicationDate
                          )}
                        </td>
                        <td style={styles.td}>
                          <span
                            style={{
                              ...styles.statusBadge,
                              background: statusColor(status),
                              color: statusTextColor(status),
                            }}
                          >
                            {status}
                          </span>
                        </td>
                        <td style={styles.td}>
                          <select
                            aria-label={`Update status for application ${id}`}
                            style={styles.rowSelect}
                            value={status}
                            disabled={updatingId === id}
                            onChange={(event) =>
                              updateStatus(id, event.target.value)
                            }
                          >
                            {STATUSES.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                          {updatingId === id && (
                            <span style={styles.updatingText}>Saving...</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div style={styles.statCard}>
      <p style={styles.statTitle}>{title}</p>
      <h2 style={styles.statValue}>{value}</h2>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#f4f7fb",
    color: "#172033",
    fontFamily: "Arial, sans-serif",
  },
  sidebar: {
    width: 245,
    minWidth: 245,
    background: "#111c36",
    color: "#fff",
    padding: "26px 16px",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 11,
    padding: "0 5px 32px",
  },
  brandIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    background: "#4f7cff",
    display: "grid",
    placeItems: "center",
    fontWeight: 800,
  },
  brandTitle: { fontSize: 17, margin: 0 },
  brandSubtitle: { fontSize: 12, color: "#aebbd3", margin: "5px 0 0" },
  menuHeading: {
    color: "#8999b8",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.3,
    paddingLeft: 10,
  },
  navButton: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    padding: "13px 12px",
    border: 0,
    borderRadius: 9,
    marginBottom: 5,
    background: "transparent",
    color: "#c7d2e6",
    textAlign: "left",
    cursor: "pointer",
    fontSize: 14,
  },
  activeNavButton: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    padding: "13px 12px",
    border: 0,
    borderRadius: 9,
    marginBottom: 5,
    background: "#2d4169",
    color: "#fff",
    textAlign: "left",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 700,
  },
  sidebarBottom: {
    marginTop: "auto",
    borderTop: "1px solid #2b3853",
    padding: "22px 8px 0",
  },
  adminLabel: { color: "#8999b8", fontSize: 10, letterSpacing: 1 },
  adminName: { fontSize: 14, marginBottom: 18 },
  logoutButton: {
    width: "100%",
    border: "1px solid #465371",
    borderRadius: 8,
    background: "transparent",
    color: "#fff",
    padding: 11,
    cursor: "pointer",
  },
  main: { flex: 1, minWidth: 0, padding: "32px", boxSizing: "border-box" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    marginBottom: 26,
  },
  heading: { fontSize: 28, margin: 0, color: "#172033" },
  subheading: { margin: "9px 0 0", color: "#738096", fontSize: 14 },
  refreshButton: {
    border: "1px solid #d6deeb",
    background: "#fff",
    padding: "11px 17px",
    borderRadius: 9,
    cursor: "pointer",
    fontWeight: 700,
    color: "#253554",
    whiteSpace: "nowrap",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
    gap: 16,
    marginBottom: 25,
  },
  statCard: {
    background: "#fff",
    border: "1px solid #e8edf5",
    borderRadius: 13,
    padding: "19px 20px",
    boxShadow: "0 3px 12px rgba(30, 50, 90, 0.03)",
  },
  statTitle: { color: "#738096", fontSize: 12, margin: "0 0 12px" },
  statValue: { fontSize: 27, margin: 0, color: "#1e2c49" },
  panel: {
    background: "#fff",
    border: "1px solid #e8edf5",
    borderRadius: 14,
    overflow: "hidden",
    boxShadow: "0 3px 12px rgba(30, 50, 90, 0.03)",
  },
  panelHeader: {
    padding: "22px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    borderBottom: "1px solid #edf1f7",
  },
  panelTitle: { fontSize: 18, margin: 0 },
  panelSubtitle: { fontSize: 13, color: "#7c879b", margin: "7px 0 0" },
  resultCount: {
    background: "#eef2ff",
    color: "#4258b5",
    padding: "7px 10px",
    borderRadius: 20,
    fontSize: 12,
    whiteSpace: "nowrap",
  },
  filters: {
    display: "flex",
    gap: 12,
    padding: "18px 24px",
    flexWrap: "wrap",
  },
  searchInput: {
    flex: "1 1 250px",
    minWidth: 0,
    padding: "12px 14px",
    border: "1px solid #dbe2ed",
    borderRadius: 8,
    fontSize: 13,
    outlineColor: "#4f7cff",
  },
  statusFilter: {
    minWidth: 160,
    padding: "12px",
    border: "1px solid #dbe2ed",
    borderRadius: 8,
    background: "#fff",
  },
  tableWrapper: { overflowX: "auto" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
    fontSize: 13,
    whiteSpace: "nowrap",
  },
  th: {
    padding: "14px 16px",
    background: "#f8faff",
    color: "#6c7890",
    fontWeight: 700,
    borderTop: "1px solid #edf1f7",
    borderBottom: "1px solid #edf1f7",
  },
  td: {
    padding: "16px",
    borderBottom: "1px solid #edf1f7",
    color: "#35415a",
  },
  statusBadge: {
    display: "inline-block",
    padding: "6px 9px",
    borderRadius: 20,
    fontSize: 10,
    fontWeight: 800,
  },
  rowSelect: {
    maxWidth: 145,
    padding: "8px",
    border: "1px solid #dbe2ed",
    borderRadius: 7,
    background: "#fff",
    fontSize: 12,
  },
  updatingText: { display: "block", marginTop: 5, color: "#64748b", fontSize: 11 },
  emptyState: { padding: "55px 20px", textAlign: "center", color: "#738096" },
  emptyIcon: { fontSize: 35, color: "#9ba9c0" },
  emptyTitle: { color: "#253554", marginBottom: 6 },
  emptyText: { fontSize: 13 },
  error: {
    background: "#fff0f0",
    border: "1px solid #ffcaca",
    color: "#a32121",
    padding: 13,
    borderRadius: 9,
    marginBottom: 18,
    fontSize: 13,
  },
  success: {
    background: "#ecfdf3",
    border: "1px solid #b7efce",
    color: "#166534",
    padding: 13,
    borderRadius: 9,
    marginBottom: 18,
    fontSize: 13,
  },
};

export default ApplicationManagement;
