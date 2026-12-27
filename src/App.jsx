import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

import AdminDashboard from "./pages/admin/Dashboard";
import AdminStudents from "./pages/admin/Students";
import AdminTeachers from "./pages/admin/Teachers";
import AdminClasses from "./pages/admin/Classes";
import AdminSubjects from "./pages/admin/Subjects";
import AdminAssign from "./pages/admin/Assign";
import AdminReports from "./pages/admin/Reports";
import AdminSettings from "./pages/admin/Settings";

import TeacherDashboard from "./pages/teacher/Dashboard";
import MarkAttendance from "./pages/teacher/MarkAttendance";
import AttendanceRecords from "./pages/teacher/Records";
import TeacherClasses from "./pages/teacher/Classes";
import LowAttendance from "./pages/teacher/LowAttendance";
import TeacherReports from "./pages/teacher/Reports";

import StudentDashboard from "./pages/student/Dashboard";
import StudentAttendance from "./pages/student/Attendance";
import StudentSubjects from "./pages/student/Subjects";
import StudentHistory from "./pages/student/History";
import StudentNotifications from "./pages/student/Notifications";

const RoleHome = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === "admin") return <Navigate to="/admin" replace />;
  if (user.role === "teacher") return <Navigate to="/teacher" replace />;
  return <Navigate to="/student" replace />;
};

const App = () => (
  <ThemeProvider>
    <DataProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
            <Route path="/" element={<RoleHome />} />
            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute role="admin" />}>
              <Route path="/admin" element={<Layout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="students" element={<AdminStudents />} />
                <Route path="teachers" element={<AdminTeachers />} />
                <Route path="classes" element={<AdminClasses />} />
                <Route path="subjects" element={<AdminSubjects />} />
                <Route path="assign" element={<AdminAssign />} />
                <Route path="reports" element={<AdminReports />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute role="teacher" />}>
              <Route path="/teacher" element={<Layout />}>
                <Route index element={<TeacherDashboard />} />
                <Route path="mark" element={<MarkAttendance />} />
                <Route path="records" element={<AttendanceRecords />} />
                <Route path="classes" element={<TeacherClasses />} />
                <Route path="low" element={<LowAttendance />} />
                <Route path="reports" element={<TeacherReports />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute role="student" />}>
              <Route path="/student" element={<Layout />}>
                <Route index element={<StudentDashboard />} />
                <Route path="attendance" element={<StudentAttendance />} />
                <Route path="subjects" element={<StudentSubjects />} />
                <Route path="history" element={<StudentHistory />} />
                <Route path="notifications" element={<StudentNotifications />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </DataProvider>
  </ThemeProvider>
);

export default App;
