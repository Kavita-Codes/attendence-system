import { useMemo, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import Button from "../../components/Button";
import { Card, Select } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import { formatDay, formatDate, toISODate } from "../../utils/helpers";
import { useOutletContext } from "react-router-dom";

const MarkAttendance = () => {
  const { user } = useAuth();
  const { search = "" } = useOutletContext() || {};
  const {
    getTeacher,
    getClassName,
    getSubjectName,
    students,
    sessions,
    saveSession,
  } = useData();
  const { showToast } = useToast();

  const teacher = getTeacher(user?.id);
  const assignments = useMemo(() => teacher?.assignments || [], [teacher]);
  const classes = useMemo(
    () => [...new Set(assignments.map((a) => a.classId))],
    [assignments]
  );

  const [classId, setClassId] = useState(classes[0] || "");
  const [subjectId, setSubjectId] = useState("");
  const [date, setDate] = useState(toISODate(new Date()));
  const [edits, setEdits] = useState({ key: "", data: {} });

  const subjectOptions = useMemo(
    () => assignments.filter((a) => a.classId === classId).map((a) => a.subjectId),
    [assignments, classId]
  );

  const activeSubjectId = subjectOptions.includes(subjectId)
    ? subjectId
    : subjectOptions[0] || "";

  const classStudents = useMemo(
    () => students.filter((student) => student.classId === classId),
    [students, classId]
  );

  const query = search.trim().toLowerCase();
  const visibleStudents = classStudents.filter(
    (student) =>
      !query ||
      student.name.toLowerCase().includes(query) ||
      student.rollNo.toLowerCase().includes(query)
  );

  const sessionKey = `${classId}|${activeSubjectId}|${date}`;

  const baseRecords = useMemo(() => {
    const existing = sessions.find(
      (session) =>
        session.date === date &&
        session.classId === classId &&
        session.subjectId === activeSubjectId
    );
    const next = {};
    classStudents.forEach((student) => {
      const found = existing?.records.find((r) => r.studentId === student.id);
      next[student.id] = found ? found.status : "present";
    });
    return next;
  }, [sessions, classId, activeSubjectId, date, classStudents]);

  const records = edits.key === sessionKey ? { ...baseRecords, ...edits.data } : baseRecords;

  const toggle = (studentId, status) => {
    const data = { ...records, [studentId]: status };
    setEdits({ key: sessionKey, data });
  };

  const markAll = (status) => {
    const data = {};
    classStudents.forEach((student) => {
      data[student.id] = status;
    });
    setEdits({ key: sessionKey, data });
  };

  const handleSave = () => {
    if (!classId || !activeSubjectId) {
      showToast("Select a class and subject first.", "error");
      return;
    }
    saveSession({
      date,
      classId,
      subjectId: activeSubjectId,
      teacherId: user.id,
      records: Object.entries(records).map(([studentId, status]) => ({ studentId, status })),
    });
    setEdits({ key: "", data: {} });
    showToast("Attendance saved successfully");
  };

  const presentCount = Object.values(records).filter((value) => value === "present").length;

  return (
    <>
      <PageHeader
        title="Mark Attendance"
        subtitle={`${formatDay(date)}, ${formatDate(date)} · ${presentCount}/${classStudents.length} present`}
      >
        <Button variant="subtle" onClick={() => markAll("present")}>
          Mark all present
        </Button>
        <Button variant="outline" onClick={() => markAll("absent")}>
          Mark all absent
        </Button>
        <Button onClick={handleSave}>Save attendance</Button>
      </PageHeader>

      <Card className="mb-5 p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <Select label="Class" value={classId} onChange={(e) => setClassId(e.target.value)}>
            {classes.map((id) => (
              <option key={id} value={id}>
                {getClassName(id)}
              </option>
            ))}
          </Select>
          <Select
            label="Subject"
            value={activeSubjectId}
            onChange={(e) => setSubjectId(e.target.value)}
          >
            {subjectOptions.map((id) => (
              <option key={id} value={id}>
                {getSubjectName(id)}
              </option>
            ))}
          </Select>
          <label className="block">
            <span className="mb-1 block text-[13px] font-semibold text-slate-700 dark:text-slate-300">
              Date
            </span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-green-600 dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            />
          </label>
        </div>
      </Card>

      <Card>
        <div className="border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
          <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
            Students ({visibleStudents.length})
          </h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-[#1a1a1a]">
          {visibleStudents.length === 0 && (
            <p className="px-4 py-8 text-center text-[14px] text-slate-400">
              No students found in this class.
            </p>
          )}
          {visibleStudents.map((student) => (
            <div
              key={student.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
            >
              <div>
                <p className="text-[14px] font-medium text-slate-800 dark:text-white">
                  {student.name}
                </p>
                <p className="text-[12px] text-slate-400">{student.rollNo}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggle(student.id, "present")}
                  className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-[13px] font-medium ${
                    records[student.id] === "present"
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-slate-300 text-slate-500 dark:border-[#333333] dark:text-slate-300"
                  }`}
                >
                  <CheckCircle2 size={14} />
                  Present
                </button>
                <button
                  onClick={() => toggle(student.id, "absent")}
                  className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-[13px] font-medium ${
                    records[student.id] === "absent"
                      ? "border-red-500 bg-red-500 text-white"
                      : "border-slate-300 text-slate-500 dark:border-[#333333] dark:text-slate-300"
                  }`}
                >
                  <XCircle size={14} />
                  Absent
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="mt-5 flex justify-end">
        <Button onClick={handleSave}>Save attendance</Button>
      </div>
    </>
  );
};

export default MarkAttendance;
