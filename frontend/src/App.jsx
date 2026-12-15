import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import EditProfile from "./pages/EditProfile";
import Job from "./pages/Job";
import ApplyJob from "./components/ApplyJob";
import Interviews from "./pages/Interviews";
import RegisterForPlacement from "./pages/RegisterForPlacement";
import StudentApproval from "./pages/StudentApproval";
import StudentManagement from "./pages/StudentManagement";
import AdminLogin from "./pages/AdminLogin";
import MyApplications from "./pages/MyApplications";
import AdminDashboard from "./pages/AdminDashboard";
import ApplicationManagement from "./pages/ApplicationManagement";
import JobManagement from "./pages/JobManagement";
import CompanyManagement from "./pages/CompanyManagement";
import InterviewManagement from "./pages/InterviewManagement";

function App() {
    return (
        <Routes>
            <Route path="/admin/interviews" element={<InterviewManagement />}/>

            <Route path="/admin/companies" element={<CompanyManagement />}
/>

            <Route path="/admin/jobs" element={<JobManagement />} />

            <Route path="/admin/applications" element={<ApplicationManagement />} />

            <Route path="/admin/dashboard" element={<AdminDashboard />} />

            {/* Main login page */}
            <Route path="/" element={<Login />} />

            {/* Student Module */}
            <Route path="/register" element={<Register />} />
            <Route
                path="/register-placement"
                element={<RegisterForPlacement />}
            />
            <Route
                path="/register-for-placement"
                element={<Navigate to="/register-placement" replace />}
            />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/edit-profile" element={<EditProfile />} />
            <Route path="/job" element={<Job />} />
            <Route path="/apply-job" element={<ApplyJob />} />
            <Route
                path="/my-applications"
                element={<MyApplications />}
            />
            <Route path="/interviews" element={<Interviews />} />

            {/* Admin Module */}
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route
                path="/student-approval"
                element={<StudentApproval />}
            />
            <Route
                path="/student-management"
                element={<StudentManagement />}
            />

            {/* Unknown routes return to the login page */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;
