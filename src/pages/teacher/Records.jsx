import { useState } from "react";
import { CheckCircle2, Pencil, Trash2, XCircle } from "lucide-react";
import Button from "../../components/Button";
import DataTable from "../../components/DataTable";
import { Card, Select } from "../../components/Field";
import Modal from "../../components/Modal";
import PageHeader from "../../components/PageHeader";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import { formatDate } from "../../utils/helpers";

const AttendanceRecords = () => {
  const { user } = useAuth();
  const {
    getTeacher,
    getClassName,
    getSubjectName,
    students,
    sessionsForTeacher,
    updateSessionRecords,
    deleteSession,
  } = useData();
  const { showToast } = useToast();

  const assignments = getTeacher(user?.id)?.assignments || [];
  const classIds = [...new Set(assignments.map((a) => a.classId))];
  const sessions = sessionsForTeacher(user?.id);

  const [classFilter, setClassFilter] = useState("all");
  const [editing, setEditing] = useState(null);
  const [records, setRecords] = useState({});

  const rows = sessions
    .filter((session) => classFilter === "all" || session.classId === classFilter)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  const openEdit = (session) => {
    setEditing(session);
    const next = {};
    session.records.forEach((record) => {
      next[record.studentId] = record.status;
    });
    setRecords(next);
  };

  const handleSave = () => {
    updateSessionRecords(
      editing.id,
      Object.entries(records).map(([studentId, status]) => ({ studentId, status }))
    );
    setEditing(null);
    showToast("Attendance updated");
  };

  const handleDelete = (session) => {
    if (window.confirm("Delete this attendance session?")) {
      deleteSession(session.id);
      showToast("Session deleted");
    }
  };

  const columns = [
    { key: "date", label: "Date", render: (row) => formatDate(row.date) },
    { key: "class", label: "Class", render: (row) => getClassName(row.classId) },
    { key: "subject", label: "Subject", render: (row) => getSubjectName(row.subjectId) },
    {
      key: "present",
      label: "Present / Total",
      render: (row) =>
        `${row.records.filter((r) => r.status === "present").length} / ${row.records.length}`,
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="flex gap-2">
          <button
            onClick={() => openEdit(row)}
            className="rounded-md border border-slate-300 p-1.5 text-slate-500 hover:border-green-600 hover:text-green-600 dark:border-[#333333] dark:text-slate-300"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => handleDelete(row)}
            className="rounded-md border border-slate-300 p-1.5 text-slate-500 hover:border-red-500 hover:text-red-500 dark:border-[#333333] dark:text-slate-300"
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  const editingStudents = editing
    ? students.filter((student) => student.classId === editing.classId)
    : [];

  return (
    <>
      <PageHeader title="Attendance Records" subtitle={`${rows.length} sessions recorded`}>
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
        <DataTable columns={columns} rows={rows} empty="No attendance recorded yet." />
      </Card>

      <Modal
        open={!!editing}
        title={editing ? `${getClassName(editing.classId)} · ${getSubjectName(editing.subjectId)}` : ""}
        onClose={() => setEditing(null)}
        footer={
          <>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Update records</Button>
          </>
        }
      >
        <p className="mb-3 text-[13px] text-slate-500 dark:text-slate-400">
          {editing ? formatDate(editing.date) : ""}
        </p>
        <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto dark:divide-[#1a1a1a]">
          {editingStudents.map((student) => (
            <div
              key={student.id}
              className="flex items-center justify-between gap-3 py-2"
            >
              <div>
                <p className="text-[14px] text-slate-800 dark:text-white">{student.name}</p>
                <p className="text-[12px] text-slate-400">{student.rollNo}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setRecords({ ...records, [student.id]: "present" })}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[12px] font-medium ${
                    records[student.id] === "present"
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-slate-300 text-slate-500 dark:border-[#333333] dark:text-slate-300"
                  }`}
                >
                  <CheckCircle2 size={13} />
                  Present
                </button>
                <button
                  onClick={() => setRecords({ ...records, [student.id]: "absent" })}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[12px] font-medium ${
                    records[student.id] === "absent"
                      ? "border-red-500 bg-red-500 text-white"
                      : "border-slate-300 text-slate-500 dark:border-[#333333] dark:text-slate-300"
                  }`}
                >
                  <XCircle size={13} />
                  Absent
                </button>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
};

export default AttendanceRecords;
