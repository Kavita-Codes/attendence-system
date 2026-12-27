import { AlertTriangle, BookOpen, CalendarCheck, Layers, Percent } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../components/Button";
import DataTable from "../../components/DataTable";
import { Card } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { formatDate, toISODate } from "../../utils/helpers";

const TeacherDashboard = () => {
  const { user } = useAuth();
  const {
    getTeacher,
    getClassName,
    getSubjectName,
    sessionsForTeacher,
    teacherStats,
    studentsOfClass,
    lowAttendanceStudents,
  } = useData();

  const teacher = getTeacher(user?.id);
  const assignments = teacher?.assignments || [];
  const sessions = sessionsForTeacher(user?.id);
  const stats = teacherStats(user?.id);

  const today = toISODate(new Date());
  const todaySessions = sessions.filter((session) => session.date === today);

  const lowList = assignments.flatMap((assignment) =>
    lowAttendanceStudents(assignment.classId).map((item) => ({
      ...item,
      className: getClassName(assignment.classId),
    }))
  );

  const recentRows = [...sessions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6)
    .map((session) => ({
      id: session.id,
      date: session.date,
      class: getClassName(session.classId),
      subject: getSubjectName(session.subjectId),
      present: session.records.filter((r) => r.status === "present").length,
      total: session.records.length,
    }));

  return (
    <>
      <PageHeader
        title={`Hello, ${user?.name}`}
        subtitle={`${assignments.length} assigned class-subject combinations`}
      >
        <Link to="/teacher/mark">
          <Button>
            <CalendarCheck size={16} />
            Mark Attendance
          </Button>
        </Link>
      </PageHeader>

      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Assigned Classes"
          value={new Set(assignments.map((a) => a.classId)).size}
          icon={Layers}
        />
        <StatCard
          label="Subjects"
          value={new Set(assignments.map((a) => a.subjectId)).size}
          icon={BookOpen}
        />
        <StatCard label="Sessions Taken" value={stats.sessions} icon={CalendarCheck} />
        <StatCard label="Avg. Attendance" value={`${stats.value}%`} icon={Percent} />
      </div>

      <Card className="mb-5">
        <div className="border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
          <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
            My classes and subjects
          </h3>
        </div>
        <DataTable
          columns={[
            { key: "className", label: "Class" },
            { key: "subjectName", label: "Subject" },
            { key: "students", label: "Students" },
            {
              key: "action",
              label: "Action",
              render: (row) => (
                <Link
                  to={`/teacher/mark?classId=${row.classId}&subjectId=${row.subjectId}`}
                  className="text-[13px] font-medium text-green-600"
                >
                  Mark attendance
                </Link>
              ),
            },
          ]}
          rows={assignments.map((assignment) => ({
            id: `${assignment.classId}-${assignment.subjectId}`,
            classId: assignment.classId,
            subjectId: assignment.subjectId,
            className: getClassName(assignment.classId),
            subjectName: getSubjectName(assignment.subjectId),
            students: studentsOfClass(assignment.classId).length,
          }))}
        />
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
            <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
              Recent sessions
            </h3>
          </div>
          <DataTable
            columns={[
              { key: "date", label: "Date", render: (row) => formatDate(row.date) },
              { key: "class", label: "Class" },
              { key: "subject", label: "Subject" },
              {
                key: "present",
                label: "Present",
                render: (row) => `${row.present} / ${row.total}`,
              },
            ]}
            rows={recentRows}
          />
        </Card>

        <Card>
          <div className="border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
            <h3 className="flex items-center gap-2 text-[15px] font-semibold text-slate-900 dark:text-white">
              <AlertTriangle size={16} className="text-red-500" />
              Low attendance ({lowList.length})
            </h3>
          </div>
          <DataTable
            columns={[
              { key: "name", label: "Student" },
              { key: "className", label: "Class" },
              {
                key: "value",
                label: "Attendance",
                render: (row) => <span className="text-red-600">{row.stats.value}%</span>,
              },
            ]}
            rows={lowList.map((item, index) => ({
              id: `${item.student.id}-${index}`,
              name: item.student.name,
              className: item.className,
              stats: item.stats,
            }))}
            empty="All students are above the minimum attendance."
          />
        </Card>
      </div>

      {todaySessions.length > 0 && (
        <Card className="mt-5 p-4">
          <p className="text-[14px] text-slate-600 dark:text-slate-300">
            {todaySessions.length} session(s) already recorded today.
          </p>
        </Card>
      )}

      {assignments.length === 0 && (
        <Card className="mt-5 p-4">
          <p className="text-[14px] text-slate-500">
            No classes assigned yet. Please contact the administrator.
          </p>
        </Card>
      )}

      <p className="mt-5 text-[13px] text-slate-400">
        Total students in your classes:{" "}
        {new Set(assignments.map((a) => a.classId)).size
          ? [...new Set(assignments.map((a) => a.classId))].reduce(
              (sum, classId) => sum + studentsOfClass(classId).length,
              0
            )
          : 0}
      </p>
    </>
  );
};

export default TeacherDashboard;
