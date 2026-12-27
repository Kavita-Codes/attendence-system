import { BookOpen, GraduationCap, Percent, School, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "../../components/Field";
import DataTable from "../../components/DataTable";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { formatDate } from "../../utils/helpers";

const AdminDashboard = () => {
  const { user } = useAuth();
  const { students, teachers, classes, subjects, sessions, classStats, getClassName, getSubjectName, getTeacher, settings } =
    useData();

  const marked = sessions.reduce((sum, s) => sum + s.records.length, 0);
  const present = sessions.reduce(
    (sum, s) => sum + s.records.filter((r) => r.status === "present").length,
    0
  );
  const overall = marked ? Math.round((present / marked) * 100) : 0;

  const classRows = classes.map((item) => ({
    id: item.id,
    name: item.name,
    department: item.department,
    students: students.filter((s) => s.classId === item.id).length,
    value: classStats(item.id).value,
  }));

  const recentRows = [...sessions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6)
    .map((session) => ({
      id: session.id,
      date: session.date,
      class: getClassName(session.classId),
      subject: getSubjectName(session.subjectId),
      teacher: getTeacher(session.teacherId)?.name || "-",
      present: session.records.filter((r) => r.status === "present").length,
      total: session.records.length,
    }));

  return (
    <>
      <PageHeader
        title={`Hello, ${user?.name}`}
        subtitle={`${settings.instituteName} · Academic year ${settings.academicYear}`}
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Students" value={students.length} icon={Users} />
        <StatCard label="Teachers" value={teachers.length} icon={GraduationCap} />
        <StatCard label="Classes" value={classes.length} icon={School} />
        <StatCard label="Subjects" value={subjects.length} icon={BookOpen} />
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <StatCard
          label="Overall Attendance"
          value={`${overall}%`}
          hint="All classes combined"
          icon={Percent}
        />
        <StatCard label="Sessions Recorded" value={sessions.length} />
        <StatCard label="Attendance Marked" value={marked} hint="Student entries" />
      </div>

      <Card className="mb-5">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
          <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
            Class-wise attendance
          </h3>
          <Link to="/admin/reports" className="text-[13px] font-medium text-green-600">
            View reports
          </Link>
        </div>
        <DataTable
          columns={[
            { key: "name", label: "Class" },
            { key: "department", label: "Department" },
            { key: "students", label: "Students" },
            {
              key: "value",
              label: "Attendance",
              render: (row) => (
                <span className={row.value < 75 ? "text-red-600" : "text-green-600"}>
                  {row.value}%
                </span>
              ),
            },
          ]}
          rows={classRows}
        />
      </Card>

      <Card>
        <div className="border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
          <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
            Recent attendance sessions
          </h3>
        </div>
        <DataTable
          columns={[
            { key: "date", label: "Date", render: (row) => formatDate(row.date) },
            { key: "class", label: "Class" },
            { key: "subject", label: "Subject" },
            { key: "teacher", label: "Teacher" },
            {
              key: "present",
              label: "Present",
              render: (row) => `${row.present} / ${row.total}`,
            },
          ]}
          rows={recentRows}
        />
      </Card>
    </>
  );
};

export default AdminDashboard;
