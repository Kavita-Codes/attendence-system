import { useState } from "react";
import { Outlet } from "react-router-dom";
import {
  AlertTriangle,
  Bell,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Layers,
  School,
  Settings,
  UserCheck,
  Users,
} from "lucide-react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useAuth } from "../context/AuthContext";

const navByRole = {
  admin: [
    {
      label: "Main",
      items: [{ to: "/admin", label: "Dashboard", icon: LayoutDashboard }],
    },
    {
      label: "Manage",
      items: [
        { to: "/admin/students", label: "Students", icon: Users },
        { to: "/admin/teachers", label: "Teachers", icon: GraduationCap },
        { to: "/admin/classes", label: "Classes", icon: School },
        { to: "/admin/subjects", label: "Subjects", icon: BookOpen },
      ],
    },
    {
      label: "Academic",
      items: [
        { to: "/admin/assign", label: "Assign Teachers", icon: UserCheck },
        { to: "/admin/reports", label: "Reports", icon: FileText },
      ],
    },
    {
      label: "System",
      items: [{ to: "/admin/settings", label: "Settings", icon: Settings }],
    },
  ],
  teacher: [
    {
      label: "Main",
      items: [{ to: "/teacher", label: "Dashboard", icon: LayoutDashboard }],
    },
    {
      label: "Attendance",
      items: [
        { to: "/teacher/mark", label: "Mark Attendance", icon: CalendarCheck },
        { to: "/teacher/records", label: "Records", icon: ClipboardList },
      ],
    },
    {
      label: "Students",
      items: [
        { to: "/teacher/classes", label: "My Classes", icon: Layers },
        { to: "/teacher/low", label: "Low Attendance", icon: AlertTriangle },
      ],
    },
    {
      label: "Reports",
      items: [{ to: "/teacher/reports", label: "Reports", icon: FileText }],
    },
  ],
  student: [
    {
      label: "Main",
      items: [{ to: "/student", label: "Dashboard", icon: LayoutDashboard }],
    },
    {
      label: "My Attendance",
      items: [
        { to: "/student/attendance", label: "Attendance", icon: CalendarCheck },
        { to: "/student/subjects", label: "Subject-wise", icon: BookOpen },
        { to: "/student/history", label: "History", icon: ClipboardList },
      ],
    },
    {
      label: "Alerts",
      items: [{ to: "/student/notifications", label: "Notifications", icon: Bell }],
    },
  ],
};

const Layout = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const groups = navByRole[user?.role] || [];

  return (
    <div className="min-h-full bg-slate-50 dark:bg-black">
      <Sidebar groups={groups} open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-[240px]">
        <Topbar
          onMenuClick={() => setOpen(true)}
          search={search}
          onSearchChange={setSearch}
          searchPlaceholder="Search records..."
        />
        <main className="p-4 lg:p-6">
          <Outlet context={{ search, setSearch }} />
        </main>
      </div>
    </div>
  );
};

export default Layout;
