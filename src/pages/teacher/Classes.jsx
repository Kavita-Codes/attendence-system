import { useState } from "react";
import { Eye } from "lucide-react";
import DataTable from "../../components/DataTable";
import { Badge, Card, Select } from "../../components/Field";
import Modal from "../../components/Modal";
import PageHeader from "../../components/PageHeader";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { formatDate } from "../../utils/helpers";

const TeacherClasses = () => {
  const { user } = useAuth();
  const {
    getTeacher,
    getClassName,
    getSubjectName,
    students,
    sessionsForStudent,
    statusOf,
    studentStats,
  } = useData();

  const assignments = getTeacher(user?.id)?.assignments || [];
  const classIds = [...new Set(assignments.map((a) => a.classId))];
  const [classFilter, setClassFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const rows = students
    .filter((student) => classIds.includes(student.classId))
    .filter((student) => classFilter === "all" || student.classId === classFilter)
    .map((student) => ({ ...student, stats: studentStats(student.id) }));

  const history = selected
    ? [...sessionsForStudent(selected.id)]
        .sort((a, b) => (a.date < b.date ? 1 : -1))
        .slice(0, 12)
        .map((session) => ({
          id: session.id,
          date: session.date,
          subject: getSubjectName(session.subjectId),
          status: statusOf(session, selected.id),
        }))
    : [];

  return (
    <>
      <PageHeader title="My Classes" subtitle="Students in your assigned classes">
        <Select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
          <option value="all">All classes</option>
          {classIds.map((id) => (
            <option key={id} value={id}>
              {getClassName(id)}
            </option>
          ))}
        </Select>
      </PageHeader>

      <Card>
        <DataTable
          columns={[
            { key: "rollNo", label: "Roll No" },
            { key: "name", label: "Student" },
            { key: "className", label: "Class", render: (row) => getClassName(row.classId) },
            {
              key: "value",
              label: "Attendance",
              render: (row) => (
                <span className={row.stats.value < 75 ? "text-red-600" : "text-green-600"}>
                  {row.stats.value}%
                </span>
              ),
            },
            {
              key: "actions",
              label: "History",
              render: (row) => (
                <button
                  onClick={() => setSelected(row)}
                  className="rounded-md border border-slate-300 p-1.5 text-slate-500 hover:border-green-600 hover:text-green-600 dark:border-[#333333] dark:text-slate-300"
                >
                  <Eye size={15} />
                </button>
              ),
            },
          ]}
          rows={rows}
        />
      </Card>

      <Modal
        open={!!selected}
        title={selected ? `${selected.name} attendance history` : ""}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <p className="mb-3 text-[13px] text-slate-500 dark:text-slate-400">
            {getClassName(selected.classId)} · Overall {selected.stats.value}%
          </p>
        )}
        <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto dark:divide-[#1a1a1a]">
          {history.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2">
              <div>
                <p className="text-[14px] text-slate-800 dark:text-white">{item.subject}</p>
                <p className="text-[12px] text-slate-400">{formatDate(item.date)}</p>
              </div>
              <Badge tone={item.status === "present" ? "green" : "red"}>
                {item.status === "present" ? "Present" : "Absent"}
              </Badge>
            </div>
          ))}
          {history.length === 0 && (
            <p className="py-6 text-center text-[13px] text-slate-400">No records found.</p>
          )}
        </div>
      </Modal>
    </>
  );
};

export default TeacherClasses;
