import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import DataTable from "../../components/DataTable";
import { Card } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";

const LowAttendance = () => {
  const { user } = useAuth();
  const { getTeacher, getClassName, settings, lowAttendanceStudents } = useData();

  const assignments = getTeacher(user?.id)?.assignments || [];
  const classIds = [...new Set(assignments.map((a) => a.classId))];

  const rows = classIds.flatMap((classId) =>
    lowAttendanceStudents(classId).map((item) => ({
      id: item.student.id,
      name: item.student.name,
      rollNo: item.student.rollNo,
      className: getClassName(classId),
      value: item.stats.value,
      present: item.stats.present,
      total: item.stats.total,
    }))
  );

  return (
    <>
      <PageHeader
        title="Low Attendance"
        subtitle={`Students below the ${settings.minAttendance}% requirement`}
      />

      <Card>
        <DataTable
          columns={[
            { key: "rollNo", label: "Roll No" },
            { key: "name", label: "Student" },
            { key: "className", label: "Class" },
            {
              key: "present",
              label: "Present / Total",
              render: (row) => `${row.present} / ${row.total}`,
            },
            {
              key: "value",
              label: "Attendance",
              render: (row) => (
                <span className="font-medium text-red-600">{row.value}%</span>
              ),
            },
          ]}
          rows={rows}
          empty="No student is below the minimum attendance."
        />
      </Card>

      <div className="mt-4 flex items-center gap-2 text-[13px] text-slate-400">
        <AlertTriangle size={15} />
        <span>
          Notify students from the <Link to="/teacher/records" className="text-green-600">records</Link> page.
        </span>
      </div>
    </>
  );
};

export default LowAttendance;
