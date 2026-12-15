
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8081";

const EMPTY_JOB = {
  jobCode: "",
  companyName: "",
  vacancy: 1,
  location: "",
  packageAmount: "",
  mustHaveSkills: "",
  goodToHaveSkills: "",
  jobDescription: "",
  requiredSkills: "",
  keyResponsibilities: "",
  industryType: "",
  department: "",
  role: "",
  employmentType: "Full-time",
  minimumExperience: 0,
  status: "ACTIVE",
  minimumQualification: "",
};

function getAdminConfig() {
  const saved = sessionStorage.getItem("adminCredentials");

  if (!saved) return {};

  try {
    const credentials = JSON.parse(saved);

    if (credentials.email && credentials.password) {
      return {
        auth: {
          username: credentials.email,
          password: credentials.password,
        },
      };
    }
  } catch (error) {
    console.error("Unable to read admin credentials:", error);
  }

  return {};
}

function getErrorMessage(err) {
  const data = err.response?.data;

  if (typeof data === "string" && data.trim()) return data;
  if (data?.message) return data.message;
  if (data?.error) return data.error;

  if (err.response?.status === 401 || err.response?.status === 403) {
    return "Access denied. Please log in again with your admin account.";
  }

  if (err.response?.status === 404) {
    return "The requested API endpoint was not found. Check the backend URL.";
  }

  if (err.response?.status >= 500) {
    return "Backend error while saving the job. Check the Eclipse console for the exact error.";
  }

  return err.message || "Something went wrong. Please try again.";
}

function JobManagement() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [form, setForm] = useState({ ...EMPTY_JOB });
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [companiesLoading, setCompaniesLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [companyError, setCompanyError] = useState("");

  // LOAD ALL JOBS
  const loadJobs = async () => {
    setLoading(true);

    try {
      const response = await axios.get(
        `${API_URL}/jobs`,
        getAdminConfig()
      );

      const data = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.content)
          ? response.data.content
          : [];

      console.log("Jobs received from backend:", data);
      setJobs(data);
      setError("");
    } catch (err) {
      console.error("Error loading jobs:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // LOAD COMPANIES
  const loadCompanies = async () => {
    setCompaniesLoading(true);
    setCompanyError("");

    try {
      const response = await axios.get(
        `${API_URL}/companies`,
        getAdminConfig()
      );

      const data = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.content)
          ? response.data.content
          : [];

      console.log("Companies received from backend:", data);
      setCompanies(data);
    } catch (err) {
      console.error("Error loading companies:", err);
      setCompanyError(getErrorMessage(err));
    } finally {
      setCompaniesLoading(false);
    }
  };

  // INITIAL LOAD
  useEffect(() => {
    if (!localStorage.getItem("admin")) {
      navigate("/admin-login");
      return;
    }

    loadJobs();
    loadCompanies();
  }, [navigate]);

  // OPEN ADD FORM
  const openAddForm = () => {
    setEditingId(null);
    setForm({ ...EMPTY_JOB });
    setError("");
    setMessage("");
    setCompanyError("");
    setShowForm(true);
  };

  // OPEN EDIT FORM
  const openEditForm = (job) => {
    setEditingId(job.jobId);

    setForm({
      ...EMPTY_JOB,
      ...job,
      vacancy: job.vacancy ?? 1,
      minimumExperience: job.minimumExperience ?? 0,
      status: job.status || "ACTIVE",
    });

    setError("");
    setMessage("");
    setCompanyError("");
    setShowForm(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // HANDLE INPUT CHANGES
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        name === "vacancy" || name === "minimumExperience"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  // SAVE JOB
  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Job form submitted.");

    setError("");
    setMessage("");
    setCompanyError("");

    // VALIDATION
    if (!form.jobCode.trim()) {
      setError("Please enter the Job Code.");
      return;
    }

    if (!form.companyName.trim()) {
      setError("Please select a company.");
      return;
    }

    if (
      form.vacancy === "" ||
      !Number.isFinite(Number(form.vacancy)) ||
      Number(form.vacancy) < 1
    ) {
      setError("Vacancies must be at least 1.");
      return;
    }

    if (
      form.minimumExperience === "" ||
      !Number.isFinite(Number(form.minimumExperience)) ||
      Number(form.minimumExperience) < 0
    ) {
      setError("Minimum experience cannot be negative.");
      return;
    }

    // CHECK SELECTED COMPANY
    const selectedCompany = companies.find(
      (company) =>
        String(company.companyName || "").trim().toLowerCase() ===
        form.companyName.trim().toLowerCase()
    );

    if (!selectedCompany) {
      setError(
        "Please select a company from the registered companies list."
      );
      return;
    }

    if (
      String(selectedCompany.status || "").toUpperCase() === "INACTIVE"
    ) {
      setError("This company is inactive. Please select an active company.");
      return;
    }

    // CREATE PAYLOAD
    const payload = {
      ...form,
      jobCode: form.jobCode.trim(),
      companyName: selectedCompany.companyName,
      vacancy: Number(form.vacancy),
      minimumExperience: Number(form.minimumExperience),
      packageAmount: form.packageAmount || "",
      status: form.status || "ACTIVE",
    };

    console.log("Job payload being sent:", payload);

    setSaving(true);

    try {
      const config = {
        ...getAdminConfig(),
        headers: {
          "Content-Type": "application/json",
        },
      };

      let response;

      if (editingId !== null) {
        // UPDATE EXISTING JOB
        console.log("Sending PUT request:", `${API_URL}/jobs/${editingId}`);

        response = await axios.put(
          `${API_URL}/jobs/${editingId}`,
          payload,
          config
        );

        console.log("PUT response:", response.data);
        setMessage("Job updated successfully.");
      } else {
        // CREATE NEW JOB
        console.log("Sending POST request:", `${API_URL}/jobs`);

        response = await axios.post(
          `${API_URL}/jobs`,
          payload,
          config
        );

        console.log("POST response status:", response.status);
        console.log("POST response data:", response.data);

        setMessage("Job added successfully.");
      }

      // CLOSE FORM AFTER SUCCESSFUL SAVE
      setShowForm(false);
      setEditingId(null);
      setForm({ ...EMPTY_JOB });

      // RELOAD JOBS FROM DATABASE
      await loadJobs();

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("Error saving job:", err);

      console.error("Request details:", {
        url: err.config?.url,
        method: err.config?.method,
        status: err.response?.status,
        response: err.response?.data,
      });

      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  // DELETE JOB
  const handleDelete = async (job) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${job.companyName} - ${job.role || job.jobCode}"?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");
    setDeletingId(job.jobId);

    try {
      await axios.delete(
        `${API_URL}/jobs/${job.jobId}`,
        getAdminConfig()
      );

      setJobs((previous) =>
        previous.filter((item) => item.jobId !== job.jobId)
      );

      setMessage("Job deleted successfully.");
    } catch (err) {
      console.error("Delete error:", err);
      setError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  // CHANGE JOB STATUS
  const handleStatusChange = async (job, newStatus) => {
    const confirmed = window.confirm(
      `Change ${job.jobCode} status to ${newStatus}?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await axios.put(
        `${API_URL}/jobs/${job.jobId}`,
        { ...job, status: newStatus },
        getAdminConfig()
      );

      setJobs((previous) =>
        previous.map((item) =>
          item.jobId === job.jobId
            ? { ...item, status: newStatus }
            : item
        )
      );

      setMessage(`Job ${job.jobCode} is now ${newStatus}.`);
    } catch (err) {
      console.error("Status update error:", err);
      setError(getErrorMessage(err));
    }
  };

  // CLOSE FORM
  const cancelForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ ...EMPTY_JOB });
    setError("");
    setCompanyError("");
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("admin");
    sessionStorage.removeItem("adminCredentials");
    navigate("/admin-login");
  };

  // SEARCH AND FILTER
  const filteredJobs = jobs.filter((job) => {
    const searchable = [
      job.jobCode,
      job.companyName,
      job.role,
      job.location,
      job.department,
      job.industryType,
      job.status,
    ]
      .join(" ")
      .toLowerCase();

    return (
      searchable.includes(search.toLowerCase()) &&
      (statusFilter === "ALL" || job.status === statusFilter)
    );
  });

  const activeCount = jobs.filter(
    (job) => job.status === "ACTIVE"
  ).length;

  const inactiveCount = jobs.filter(
    (job) => job.status === "INACTIVE"
  ).length;

  // AVAILABLE COMPANIES
  const availableCompanies = companies.filter((company) => {
    const isActive =
      String(company.status || "").toUpperCase() !== "INACTIVE";

    const isCurrentCompany =
      editingId !== null &&
      String(company.companyName || "").toLowerCase() ===
        String(form.companyName || "").toLowerCase();

    return isActive || isCurrentCompany;
  });

  const currentCompanyExists = companies.some(
    (company) =>
      String(company.companyName || "").trim().toLowerCase() ===
      String(form.companyName || "").trim().toLowerCase()
  );

  return (
    <div style={styles.page}>
      {/* SIDEBAR */}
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
          type="button"
          style={styles.navButton}
          onClick={() => navigate("/admin/dashboard")}
        >
          ▦ <span>Dashboard</span>
        </button>

        <button
          type="button"
          style={styles.navButton}
          onClick={() => navigate("/student-approval")}
        >
          ✓ <span>Student Approval</span>
        </button>

        <button
          type="button"
          style={styles.navButton}
          onClick={() => navigate("/student-management")}
        >
          ♙ <span>Student Management</span>
        </button>

        <button type="button" style={styles.activeNavButton}>
          ▤ <span>Job Management</span>
        </button>

        <button
          type="button"
          style={styles.navButton}
          onClick={() => navigate("/admin/companies")}
        >
          ▣ <span>Company Management</span>
        </button>

        <button
          type="button"
          style={styles.navButton}
          onClick={() => navigate("/admin/applications")}
        >
          ▣ <span>Applications</span>
        </button>

        <div style={styles.sidebarBottom}>
          <p style={styles.adminLabel}>SIGNED IN AS</p>
          <p style={styles.adminName}>Administrator</p>

          <button
            type="button"
            style={styles.logoutButton}
            onClick={logout}
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.heading}>Job Management</h1>
            <p style={styles.subheading}>
              Create job openings and manage recruitment opportunities.
            </p>
          </div>

          <div style={styles.headerActions}>
            <button
              type="button"
              style={styles.refreshButton}
              onClick={() => {
                loadJobs();
                loadCompanies();
              }}
            >
              ↻ Refresh
            </button>

            <button
              type="button"
              style={styles.addButton}
              onClick={openAddForm}
            >
              + Add Job
            </button>
          </div>
        </header>

        {error && <div style={styles.error}>{error}</div>}
        {message && <div style={styles.success}>{message}</div>}

        {/* ADD / EDIT FORM */}
        {showForm && (
          <section style={styles.formPanel}>
            <div style={styles.formHeader}>
              <div>
                <h2 style={styles.panelTitle}>
                  {editingId !== null ? "Edit Job" : "Create New Job"}
                </h2>
                <p style={styles.panelSubtitle}>
                  Complete the job information below.
                </p>
              </div>

              <button
                type="button"
                style={styles.cancelButton}
                onClick={cancelForm}
              >
                ✕ Close
              </button>
            </div>

            {companyError && (
              <div style={styles.error}>{companyError}</div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div style={styles.formGrid}>
                <Field label="Job Code *">
                  <input
                    style={styles.input}
                    name="jobCode"
                    value={form.jobCode}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    placeholder="e.g. JOB-001"
                  />
                </Field>

                <Field label="Select Company *">
                  <select
                    style={styles.input}
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    required
                    disabled={companiesLoading || companies.length === 0}
                  >
                    <option value="">
                      {companiesLoading
                        ? "Loading companies..."
                        : companies.length === 0
                          ? "No companies available"
                          : "Select a company"}
                    </option>

                    {availableCompanies.map((company) => (
                      <option
                        key={company.companyId}
                        value={company.companyName}
                      >
                        {company.companyName}
                        {String(company.status || "").toUpperCase() ===
                        "INACTIVE"
                          ? " (Inactive)"
                          : ""}
                      </option>
                    ))}

                    {editingId !== null &&
                      form.companyName &&
                      !currentCompanyExists && (
                        <option value={form.companyName}>
                          {form.companyName} (Existing job company)
                        </option>
                      )}
                  </select>

                  {companies.length === 0 && !companiesLoading && (
                    <span style={styles.helperText}>
                      Add a company first in Company Management.
                    </span>
                  )}
                </Field>

                <Field label="Job Role">
                  <input
                    style={styles.input}
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    placeholder="e.g. Software Developer"
                  />
                </Field>

                <Field label="Location">
                  <input
                    style={styles.input}
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. Pune"
                  />
                </Field>

                <Field label="Department">
                  <input
                    style={styles.input}
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    placeholder="e.g. Engineering"
                  />
                </Field>

                <Field label="Industry Type">
                  <input
                    style={styles.input}
                    name="industryType"
                    value={form.industryType}
                    onChange={handleChange}
                    placeholder="e.g. IT"
                  />
                </Field>

                <Field label="Employment Type">
                  <select
                    style={styles.input}
                    name="employmentType"
                    value={form.employmentType}
                    onChange={handleChange}
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>
                </Field>

                <Field label="Package">
                  <input
                    style={styles.input}
                    name="packageAmount"
                    value={form.packageAmount}
                    onChange={handleChange}
                    placeholder="e.g. 5 LPA"
                  />
                </Field>

                <Field label="Number of Vacancies *">
                  <input
                    style={styles.input}
                    type="number"
                    name="vacancy"
                    min="1"
                    value={form.vacancy}
                    onChange={handleChange}
                    required
                  />
                </Field>

                <Field label="Minimum Experience (years) *">
                  <input
                    style={styles.input}
                    type="number"
                    name="minimumExperience"
                    min="0"
                    value={form.minimumExperience}
                    onChange={handleChange}
                    required
                  />
                </Field>

                <Field label="Minimum Qualification">
                  <input
                    style={styles.input}
                    name="minimumQualification"
                    value={form.minimumQualification}
                    onChange={handleChange}
                    placeholder="e.g. Bachelor's degree"
                  />
                </Field>

                <Field label="Job Status">
                  <select
                    style={styles.input}
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                  </select>
                </Field>

                <Field label="Must-have Skills">
                  <textarea
                    style={styles.textarea}
                    name="mustHaveSkills"
                    value={form.mustHaveSkills}
                    onChange={handleChange}
                    placeholder="e.g. Java, SQL, React"
                  />
                </Field>

                <Field label="Required Skills">
                  <textarea
                    style={styles.textarea}
                    name="requiredSkills"
                    value={form.requiredSkills}
                    onChange={handleChange}
                    placeholder="Required technical skills"
                  />
                </Field>

                <Field label="Good-to-have Skills">
                  <textarea
                    style={styles.textarea}
                    name="goodToHaveSkills"
                    value={form.goodToHaveSkills}
                    onChange={handleChange}
                    placeholder="Optional additional skills"
                  />
                </Field>

                <Field label="Key Responsibilities">
                  <textarea
                    style={styles.textarea}
                    name="keyResponsibilities"
                    value={form.keyResponsibilities}
                    onChange={handleChange}
                    placeholder="Describe the main responsibilities"
                  />
                </Field>

                <Field label="Job Description" full>
                  <textarea
                    style={styles.textareaLarge}
                    name="jobDescription"
                    value={form.jobDescription}
                    onChange={handleChange}
                    placeholder="Enter the full job description"
                  />
                </Field>
              </div>

              <div style={styles.formActions}>
                <button
                  type="button"
                  style={styles.cancelButton}
                  onClick={cancelForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  style={styles.addButton}
                  disabled={saving || companiesLoading}
                >
                  {saving
                    ? "Saving..."
                    : editingId !== null
                      ? "Save Changes"
                      : "Create Job"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* JOB STATISTICS */}
        <section style={styles.statsGrid}>
          <StatCard title="Total Jobs" value={jobs.length} />
          <StatCard title="Active Jobs" value={activeCount} />
          <StatCard title="Inactive Jobs" value={inactiveCount} />
        </section>

        {/* JOB LIST */}
        <section style={styles.panel}>
          <div style={styles.panelHeader}>
            <div>
              <h2 style={styles.panelTitle}>All Job Openings</h2>
              <p style={styles.panelSubtitle}>
                Search, edit, activate, deactivate, or delete job listings.
              </p>
            </div>

            <span style={styles.resultCount}>
              {filteredJobs.length} results
            </span>
          </div>

          <div style={styles.filters}>
            <input
              style={styles.searchInput}
              placeholder="Search by company, role, job code, location..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              style={styles.statusFilter}
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="ALL">All statuses</option>
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>
          </div>

          {loading ? (
            <div style={styles.emptyState}>Loading jobs...</div>
          ) : filteredJobs.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>▤</div>
              <h3 style={styles.emptyTitle}>No jobs found</h3>
              <p style={styles.emptyText}>
                Add a job or change your search filters.
              </p>

              <button
                type="button"
                style={styles.addButton}
                onClick={openAddForm}
              >
                + Add First Job
              </button>
            </div>
          ) : (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Job</th>
                    <th style={styles.th}>Company</th>
                    <th style={styles.th}>Location</th>
                    <th style={styles.th}>Package</th>
                    <th style={styles.th}>Vacancies</th>
                    <th style={styles.th}>Experience</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredJobs.map((job) => (
                    <tr key={job.jobId}>
                      <td style={styles.td}>
                        <strong>{job.jobCode}</strong>
                        <span style={styles.roleText}>
                          {job.role || "Role not specified"}
                        </span>
                      </td>

                      <td style={styles.td}>
                        <strong>{job.companyName}</strong>
                        <span style={styles.roleText}>
                          {job.department || job.industryType || "—"}
                        </span>
                      </td>

                      <td style={styles.td}>{job.location || "—"}</td>
                      <td style={styles.td}>{job.packageAmount || "—"}</td>
                      <td style={styles.td}>{job.vacancy ?? "—"}</td>

                      <td style={styles.td}>
                        {job.minimumExperience ?? 0} year(s)
                      </td>

                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.statusBadge,
                            background:
                              job.status === "ACTIVE" ? "#dcfce7" : "#fee2e2",
                            color:
                              job.status === "ACTIVE" ? "#166534" : "#b91c1c",
                          }}
                        >
                          {job.status || "UNKNOWN"}
                        </span>

                        <button
                          type="button"
                          style={styles.statusAction}
                          onClick={() =>
                            handleStatusChange(
                              job,
                              job.status === "ACTIVE" ? "INACTIVE" : "ACTIVE"
                            )
                          }
                        >
                          {job.status === "ACTIVE" ? "Deactivate" : "Activate"}
                        </button>
                      </td>

                      <td style={styles.td}>
                        <div style={styles.actionGroup}>
                          <button
                            type="button"
                            style={styles.editButton}
                            onClick={() => openEditForm(job)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            style={styles.deleteButton}
                            onClick={() => handleDelete(job)}
                            disabled={deletingId === job.jobId}
                          >
                            {deletingId === job.jobId
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function Field({ label, children, full = false }) {
  return (
    <label
      style={{
        ...styles.field,
        ...(full ? styles.fullField : {}),
      }}
    >
      <span style={styles.fieldLabel}>{label}</span>
      {children}
    </label>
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
  main: {
    flex: 1,
    minWidth: 0,
    padding: 32,
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
    flexWrap: "wrap",
    marginBottom: 26,
  },
  heading: { fontSize: 28, margin: 0, color: "#172033" },
  subheading: { margin: "9px 0 0", color: "#738096", fontSize: 14 },
  headerActions: { display: "flex", gap: 10, flexWrap: "wrap" },
  refreshButton: {
    border: "1px solid #d6deeb",
    background: "#fff",
    padding: "11px 17px",
    borderRadius: 9,
    cursor: "pointer",
    fontWeight: 700,
    color: "#253554",
  },
  addButton: {
    border: 0,
    background: "#4263eb",
    color: "#fff",
    padding: "11px 17px",
    borderRadius: 9,
    cursor: "pointer",
    fontWeight: 700,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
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
  },
  statusFilter: {
    minWidth: 160,
    padding: 12,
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
    padding: 16,
    borderBottom: "1px solid #edf1f7",
    color: "#35415a",
    verticalAlign: "middle",
  },
  roleText: {
    display: "block",
    marginTop: 5,
    color: "#8490a5",
    fontSize: 11,
  },
  statusBadge: {
    display: "inline-block",
    padding: "6px 9px",
    borderRadius: 20,
    fontSize: 10,
    fontWeight: 800,
  },
  statusAction: {
    display: "block",
    marginTop: 8,
    border: "1px solid #dbe2ed",
    borderRadius: 6,
    background: "#fff",
    color: "#35415a",
    padding: "6px 8px",
    fontSize: 11,
    cursor: "pointer",
  },
  actionGroup: { display: "flex", gap: 7 },
  editButton: {
    border: "1px solid #cbd8ff",
    borderRadius: 7,
    background: "#eef2ff",
    color: "#334dc7",
    padding: "8px 10px",
    cursor: "pointer",
  },
  deleteButton: {
    border: "1px solid #fecaca",
    borderRadius: 7,
    background: "#fff1f2",
    color: "#be123c",
    padding: "8px 10px",
    cursor: "pointer",
  },
  emptyState: {
    padding: "50px 20px",
    textAlign: "center",
    color: "#738096",
  },
  emptyIcon: { fontSize: 35, color: "#9ba9c0" },
  emptyTitle: { color: "#253554", marginBottom: 6 },
  emptyText: { fontSize: 13, marginBottom: 20 },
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
  formPanel: {
    background: "#fff",
    border: "1px solid #e8edf5",
    borderRadius: 14,
    padding: 24,
    marginBottom: 25,
    boxShadow: "0 3px 12px rgba(30, 50, 90, 0.03)",
  },
  formHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: 19,
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    minWidth: 0,
    fontSize: 13,
  },
  fullField: { gridColumn: "1 / -1" },
  fieldLabel: { color: "#43506a", fontWeight: 700 },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "11px 12px",
    border: "1px solid #dbe2ed",
    borderRadius: 8,
    background: "#fff",
    color: "#253554",
    fontSize: 13,
  },
  helperText: {
    color: "#a32121",
    fontSize: 11,
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    minHeight: 76,
    resize: "vertical",
    padding: 12,
    border: "1px solid #dbe2ed",
    borderRadius: 8,
    fontFamily: "Arial, sans-serif",
    fontSize: 13,
  },
  textareaLarge: {
    width: "100%",
    boxSizing: "border-box",
    minHeight: 120,
    resize: "vertical",
    padding: 12,
    border: "1px solid #dbe2ed",
    borderRadius: 8,
    fontFamily: "Arial, sans-serif",
    fontSize: 13,
  },
  formActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 24,
    paddingTop: 18,
    borderTop: "1px solid #edf1f7",
  },
  cancelButton: {
    border: "1px solid #d6deeb",
    background: "#fff",
    color: "#35415a",
    padding: "10px 15px",
    borderRadius: 8,
    cursor: "pointer",
  },
};
export default JobManagement;