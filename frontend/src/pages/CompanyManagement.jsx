import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8081";

const EMPTY_COMPANY = {
    companyName: "",
    industryCategory: "",
    website: "",
    companyEmail: "",
    contactNumber: "",
    hrContactName: "",
    hrEmail: "",
    hrPhone: "",
    address: "",
    description: "",
    logoUrl: "",
    status: "ACTIVE"
};

function getAdminConfig() {
    try {
        const credentials = JSON.parse(
            sessionStorage.getItem("adminCredentials")
        );

        return credentials?.email && credentials?.password
            ? {
                auth: {
                    username: credentials.email,
                    password: credentials.password
                }
            }
            : {};
    } catch {
        return {};
    }
}

const inputStyle = {
    width: "100%",
    padding: "11px 12px",
    border: "1px solid #d1d5db",
    borderRadius: 8,
    boxSizing: "border-box",
    fontSize: 14
};

const buttonStyle = {
    border: 0,
    borderRadius: 8,
    padding: "10px 15px",
    cursor: "pointer",
    fontWeight: 600
};

export default function CompanyManagement() {
    const navigate = useNavigate();

    const [companies, setCompanies] = useState([]);
    const [form, setForm] = useState(EMPTY_COMPANY);
    const [editingId, setEditingId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const loadCompanies = async () => {
        setLoading(true);

        try {
            const response = await axios.get(
                `${API_URL}/companies`,
                getAdminConfig()
            );

            setCompanies(
                Array.isArray(response.data) ? response.data : []
            );

            setError("");
        } catch (err) {
            setError(
                err.response?.status === 401 ||
                err.response?.status === 403
                    ? "Admin access denied. Please log in again."
                    : "Unable to load companies. Check that the backend is running."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!localStorage.getItem("admin")) {
            navigate("/admin-login");
            return;
        }

        loadCompanies();
    }, [navigate]);

    const change = (event) => {
        setForm(previous => ({
            ...previous,
            [event.target.name]: event.target.value
        }));
    };

    const startAdd = () => {
        setEditingId(null);
        setForm({ ...EMPTY_COMPANY });
        setError("");
        setMessage("");
        setShowForm(true);
    };

    const startEdit = (company) => {
        setEditingId(company.companyId);
        setForm({
            ...EMPTY_COMPANY,
            ...company
        });

        setError("");
        setMessage("");
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const saveCompany = async (event) => {
        event.preventDefault();

        if (!form.companyName.trim()) {
            setError("Company name is required.");
            return;
        }

        setSaving(true);
        setError("");
        setMessage("");

        try {
            if (editingId) {
                await axios.put(
                    `${API_URL}/companies/${editingId}`,
                    form,
                    getAdminConfig()
                );
            } else {
                await axios.post(
                    `${API_URL}/companies`,
                    form,
                    getAdminConfig()
                );
            }

            setMessage(
                editingId
                    ? "Company updated successfully."
                    : "Company added successfully."
            );

            setShowForm(false);
            setEditingId(null);
            setForm({ ...EMPTY_COMPANY });

            await loadCompanies();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Unable to save company. Check the details and try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const toggleStatus = async (company) => {
        const status =
            company.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";

        try {
            await axios.put(
                `${API_URL}/companies/${company.companyId}/status`,
                null,
                {
                    ...getAdminConfig(),
                    params: { status }
                }
            );

            setMessage(
                `${company.companyName} is now ${status.toLowerCase()}.`
            );

            await loadCompanies();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update company status."
            );
        }
    };

    const filtered = companies.filter(company =>
        [
            company.companyName,
            company.industryCategory,
            company.companyEmail,
            company.contactNumber
        ].some(value =>
            String(value || "")
                .toLowerCase()
                .includes(search.toLowerCase())
        )
    );

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f4f6fb",
                fontFamily: "Arial, sans-serif",
                color: "#172033"
            }}
        >
            <header
                style={{
                    background: "#172554",
                    color: "white",
                    padding: "17px 5%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 12
                }}
            >
                <div>
                    <div style={{ fontSize: 20, fontWeight: 700 }}>
                        Placement CRM
                    </div>

                    <div style={{ opacity: 0.8, fontSize: 13 }}>
                        Company Management
                    </div>
                </div>

                <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
                    <button
                        style={{
                            ...buttonStyle,
                            background: "#334155",
                            color: "white"
                        }}
                        onClick={() => navigate("/admin/dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                        style={{
                            ...buttonStyle,
                            background: "#334155",
                            color: "white"
                        }}
                        onClick={() => navigate("/admin/jobs")}
                    >
                        Job Management
                    </button>

                    <button
                        style={{
                            ...buttonStyle,
                            background: "#334155",
                            color: "white"
                        }}
                        onClick={() => navigate("/admin/applications")}
                    >
                        Applications
                    </button>
                </div>
            </header>

            <main
                style={{
                    maxWidth: 1180,
                    margin: "28px auto",
                    padding: "0 18px"
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 12,
                        flexWrap: "wrap",
                        marginBottom: 18
                    }}
                >
                    <div>
                        <h1 style={{ margin: 0, fontSize: 27 }}>
                            Company Management
                        </h1>

                        <p style={{ color: "#64748b", margin: "7px 0 0" }}>
                            Add and maintain company recruitment information.
                        </p>
                    </div>

                    <button
                        onClick={startAdd}
                        style={{
                            ...buttonStyle,
                            background: "#2563eb",
                            color: "white"
                        }}
                    >
                        + Add Company
                    </button>
                </div>

                {error && (
                    <div
                        style={{
                            background: "#fee2e2",
                            color: "#991b1b",
                            padding: 12,
                            borderRadius: 8,
                            marginBottom: 12
                        }}
                    >
                        {String(error)}
                    </div>
                )}

                {message && (
                    <div
                        style={{
                            background: "#dcfce7",
                            color: "#166534",
                            padding: 12,
                            borderRadius: 8,
                            marginBottom: 12
                        }}
                    >
                        {message}
                    </div>
                )}

                {showForm && (
                    <form
                        onSubmit={saveCompany}
                        style={{
                            background: "white",
                            padding: 22,
                            borderRadius: 12,
                            boxShadow: "0 2px 12px #0f172a10",
                            marginBottom: 22
                        }}
                    >
                        <h2 style={{ marginTop: 0 }}>
                            {editingId ? "Edit Company" : "Add New Company"}
                        </h2>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fit,minmax(230px,1fr))",
                                gap: 13
                            }}
                        >
                            {[
                                ["companyName", "Company Name *"],
                                ["industryCategory", "Industry Category"],
                                ["website", "Company Website"],
                                ["companyEmail", "Company Email"],
                                ["contactNumber", "Company Contact Number"],
                                ["hrContactName", "HR / Contact Person"],
                                ["hrEmail", "HR Email"],
                                ["hrPhone", "HR Phone"],
                                ["logoUrl", "Company Logo URL"]
                            ].map(([name, label]) => (
                                <label
                                    key={name}
                                    style={{
                                        display: "grid",
                                        gap: 6,
                                        fontSize: 13,
                                        fontWeight: 600
                                    }}
                                >
                                    {label}

                                    <input
                                        style={inputStyle}
                                        name={name}
                                        value={form[name] || ""}
                                        onChange={change}
                                        required={name === "companyName"}
                                    />
                                </label>
                            ))}

                            <label
                                style={{
                                    display: "grid",
                                    gap: 6,
                                    fontSize: 13,
                                    fontWeight: 600
                                }}
                            >
                                Status

                                <select
                                    style={inputStyle}
                                    name="status"
                                    value={form.status}
                                    onChange={change}
                                >
                                    <option value="ACTIVE">Active</option>
                                    <option value="INACTIVE">Inactive</option>
                                </select>
                            </label>

                            <label
                                style={{
                                    display: "grid",
                                    gap: 6,
                                    fontSize: 13,
                                    fontWeight: 600,
                                    gridColumn: "1 / -1"
                                }}
                            >
                                Address

                                <textarea
                                    style={inputStyle}
                                    rows="2"
                                    name="address"
                                    value={form.address || ""}
                                    onChange={change}
                                />
                            </label>

                            <label
                                style={{
                                    display: "grid",
                                    gap: 6,
                                    fontSize: 13,
                                    fontWeight: 600,
                                    gridColumn: "1 / -1"
                                }}
                            >
                                Company Description

                                <textarea
                                    style={inputStyle}
                                    rows="3"
                                    name="description"
                                    value={form.description || ""}
                                    onChange={change}
                                />
                            </label>
                        </div>

                        <div
                            style={{
                                display: "flex",
                                gap: 9,
                                marginTop: 16
                            }}
                        >
                            <button
                                disabled={saving}
                                style={{
                                    ...buttonStyle,
                                    background: "#2563eb",
                                    color: "white"
                                }}
                            >
                                {saving ? "Saving..." : "Save Company"}
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                style={{
                                    ...buttonStyle,
                                    background: "#e2e8f0"
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}

                <section
                    style={{
                        background: "white",
                        borderRadius: 12,
                        padding: 18,
                        boxShadow: "0 2px 12px #0f172a10"
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 12,
                            flexWrap: "wrap",
                            marginBottom: 15
                        }}
                    >
                        <h2 style={{ margin: 0, fontSize: 19 }}>
                            Registered Companies ({companies.length})
                        </h2>

                        <input
                            style={{ ...inputStyle, maxWidth: 330 }}
                            placeholder="Search company, industry, email..."
                            value={search}
                            onChange={event => setSearch(event.target.value)}
                        />
                    </div>

                    {loading ? (
                        <p>Loading companies...</p>
                    ) : filtered.length === 0 ? (
                        <p style={{ color: "#64748b" }}>
                            No companies found. Add your first company.
                        </p>
                    ) : (
                        <div style={{ overflowX: "auto" }}>
                            <table
                                style={{
                                    width: "100%",
                                    borderCollapse: "collapse",
                                    minWidth: 850
                                }}
                            >
                                <thead>
                                    <tr
                                        style={{
                                            background: "#f1f5f9",
                                            textAlign: "left"
                                        }}
                                    >
                                        {[
                                            "Company",
                                            "Industry",
                                            "Contact",
                                            "HR Contact",
                                            "Status",
                                            "Actions"
                                        ].map(item => (
                                            <th
                                                key={item}
                                                style={{
                                                    padding: 12,
                                                    fontSize: 13
                                                }}
                                            >
                                                {item}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {filtered.map(company => (
                                        <tr
                                            key={company.companyId}
                                            style={{
                                                borderTop: "1px solid #e2e8f0"
                                            }}
                                        >
                                            <td style={{ padding: 12 }}>
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 9
                                                    }}
                                                >
                                                    {company.logoUrl && (
                                                        <img
                                                            src={company.logoUrl}
                                                            alt=""
                                                            style={{
                                                                width: 34,
                                                                height: 34,
                                                                objectFit: "contain",
                                                                borderRadius: 6
                                                            }}
                                                        />
                                                    )}

                                                    <div>
                                                        <strong>
                                                            {company.companyName}
                                                        </strong>

                                                        <div
                                                            style={{
                                                                color: "#64748b",
                                                                fontSize: 12
                                                            }}
                                                        >
                                                            {company.companyEmail || "No email"}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td style={{ padding: 12 }}>
                                                {company.industryCategory || "—"}
                                            </td>

                                            <td style={{ padding: 12 }}>
                                                {company.contactNumber || "—"}
                                            </td>

                                            <td style={{ padding: 12 }}>
                                                {company.hrContactName || "—"}

                                                <div
                                                    style={{
                                                        color: "#64748b",
                                                        fontSize: 12
                                                    }}
                                                >
                                                    {company.hrEmail || ""}
                                                </div>
                                            </td>

                                            <td style={{ padding: 12 }}>
                                                <span
                                                    style={{
                                                        color:
                                                            company.status === "ACTIVE"
                                                                ? "#15803d"
                                                                : "#b91c1c",
                                                        fontWeight: 700
                                                    }}
                                                >
                                                    {company.status}
                                                </span>
                                            </td>

                                            <td
                                                style={{
                                                    padding: 12,
                                                    whiteSpace: "nowrap"
                                                }}
                                            >
                                                <button
                                                    onClick={() => startEdit(company)}
                                                    style={{
                                                        ...buttonStyle,
                                                        background: "#dbeafe",
                                                        color: "#1d4ed8",
                                                        marginRight: 6
                                                    }}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => toggleStatus(company)}
                                                    style={{
                                                        ...buttonStyle,
                                                        background:
                                                            company.status === "ACTIVE"
                                                                ? "#fee2e2"
                                                                : "#dcfce7",
                                                        color:
                                                            company.status === "ACTIVE"
                                                                ? "#991b1b"
                                                                : "#166534"
                                                    }}
                                                >
                                                    {company.status === "ACTIVE"
                                                        ? "Deactivate"
                                                        : "Activate"}
                                                </button>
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