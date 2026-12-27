import { Bell, BookOpen, CalendarCheck, Percent, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge, Card } from "../../components/Field";
import DataTable from "../../components/DataTable";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { formatDate } from "../../utils/helpers";

const StudentDashboard = () => {
  const { user } = useAuth();
  const {
    getStudent,
    getClassName,
    getSubjectName,
    subjectsOfClass,
    subjectStats,
    sessionsForStudent,
    statusOf,
    studentStats,
    notificationsForStudent,
    settings,
  } = useData();

  const student = getStudent(user?.id);
  const stats = studentStats(user?.id);
  const subjectRows = student
    ? subjectsOfClass(student.classId).map((subject) => ({
        id: subject.id,
        name: subject.name,
        code: subject.code,
        ...subjectStats(user.id, subject.id),
      }))
    : [];

  const recent = student
    ? [...sessionsForStudent(user.id)]
        .sort((a, b) => (a.date < b.date ? 1 : -1))
        .slice(0, 6)
        .map((session) => ({
          id: session.id,
          date: session.date,
          subject: getSubjectName(session.subjectId),
          status: statusOf(session, user.id),
        }))
    : [];

  const alerts = student ? notificationsForStudent(user.id).slice(0, 3) : [];

  return (
    <>
      <PageHeader
        title={`Hello, ${user?.name}`}
        subtitle={`${student ? getClassName(student.classId) : ""} · Roll No ${student?.rollNo || "-"}`}
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Overall Attendance"
          value={`${stats.value}%`}
          hint={`Minimum required ${settings.minAttendance}%`}
          icon={Percent}
        />
        <StatCard label="Sessions Attended" value={stats.present} icon={CalendarCheck} />
        <StatCard label="Absent" value={stats.absent} icon={XCircle} tone="red" />
        <StatCard label="Subjects" value={subjectRows.length} icon={BookOpen} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
            <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
              Subject-wise attendance
            </h3>
            <Link to="/student/subjects" className="text-[13px] font-medium text-green-600">
              View all
            </Link>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Subject" },
              { key: "present", label: "Present" },
              { key: "total", label: "Total" },
              {
                key: "value",
                label: "%",
                render: (row) => (
                  <span className={row.value < 75 ? "text-red-600" : "text-green-600"}>
                    {row.value}%
                  </span>
                ),
              },
            ]}
            rows={subjectRows}
          />
        </Card>

        <Card>
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
            <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
              Recent attendance
            </h3>
            <Link to="/student/history" className="text-[13px] font-medium text-green-600">
              View all
            </Link>
          </div>
          <DataTable
            columns={[
              { key: "date", label: "Date", render: (row) => formatDate(row.date) },
              { key: "subject", label: "Subject" },
              {
                key: "status",
                label: "Status",
                render: (row) => (
                  <Badge tone={row.status === "present" ? "green" : "red"}>
                    {row.status === "present" ? "Present" : "Absent"}
                  </Badge>
                ),
              },
            ]}
            rows={recent}
          />
        </Card>
      </div>

      <Card className="mt-5">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
          <h3 className="flex items-center gap-2 text-[15px] font-semibold text-slate-900 dark:text-white">
            <Bell size={16} className="text-green-600" />
            Notifications
          </h3>
          <Link to="/student/notifications" className="text-[13px] font-medium text-green-600">
            View all
          </Link>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-[#1a1a1a]">
          {alerts.map((item) => (
            <div key={item.id} className="px-4 py-3">
              <p className="text-[14px] font-medium text-slate-800 dark:text-white">
                {item.title}
              </p>
              <p className="text-[13px] text-slate-500 dark:text-slate-400">{item.message}</p>
              <p className="text-[12px] text-slate-400">{formatDate(item.date)}</p>
            </div>
          ))}
          {alerts.length === 0 && (
            <p className="px-4 py-6 text-center text-[13px] text-slate-400">
              No notifications yet.
            </p>
          )}
        </div>
      </Card>
    </>
  );
};

export default StudentDashboard;
