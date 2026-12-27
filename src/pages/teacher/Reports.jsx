import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import Button from "../../components/Button";
import DataTable from "../../components/DataTable";
import { Card, Select } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { downloadCSV, percent, toISODate } from "../../utils/helpers";

const TeacherReports = () => {
  const { user } = useAuth();
  const { getTeacher, getClassName, getSubjectName, students, sessionsForTeacher } = useData();

  const assignments = getTeacher(user?.id)?.assignments || [];
  const classIds = [...new Set(assignments.map((a) => a.classId))];
  const [classId, setClassId] = useState(classIds[0] || "");
  const [subjectId, setSubjectId] = useState("all");

  const subjectIds = assignments
    .filter((a) => a.classId === classId)
    .map((a) => a.subjectId);

  const sessions = useMemo(
    () =>
      sessionsForTeacher(user?.id).filter(
        (session) =>
          session.classId === classId &&
          (subjectId === "all" || session.subjectId === subjectId)
      ),
    [sessionsForTeacher, user?.id, classId, subjectId]
  );

  const studentRows = students
    .filter((student) => student.classId === classId)
    .map((student) => {
      const present = sessions.filter(
        (session) =>
          session.records.find((r) => r.studentId === student.id)?.status === "present"
      ).length;
      return {
        id: student.id,
        name: student.name,
        rollNo: student.rollNo,
        total: sessions.length,
        present,
        absent: sessions.length - present,
        value: percent(present, sessions.length),
      };
    });

  const marked = sessions.reduce((sum, s) => sum + s.records.length, 0);
  const present = sessions.reduce(
    (sum, s) => sum + s.records.filter((r) => r.status === "present").length,
    0
  );

  const handleExport = () => {
    const rows = [
      ["Roll No", "Name", "Class", "Sessions", "Present", "Absent", "Percentage"],
      ...studentRows.map((row) => [
        row.rollNo,
        row.name,
        getClassName(classId),
        row.total,
        row.present,
        row.absent,
        `${row.value}%`,
      ]),
    ];
    downloadCSV(`class-report-${toISODate(new Date())}.csv`, rows);
  };

  return (
    <>
      <PageHeader title="Class Reports" subtitle="Attendance report for your classes">
        <Select value={classId} onChange={(e) => setClassId(e.target.value)}>
          {classIds.map((id) => (
            <option key={id} value={id}>
              {getClassName(id)}
            </option>
          ))}
        </Select>
        <Select value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
          <option value="all">All subjects</option>
          {subjectIds.map((id) => (
            <option key={id} value={id}>
              {getSubjectName(id)}
            </option>
          ))}
        </Select>
        <Button variant="outline" onClick={handleExport}>
          <Download size={16} />
          Export CSV
        </Button>
      </PageHeader>

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <StatCard label="Sessions" value={sessions.length} />
        <StatCard label="Students" value={studentRows.length} />
        <StatCard label="Class Attendance" value={`${percent(present, marked)}%`} />
      </div>

      <Card>
        <DataTable
          columns={[
            { key: "rollNo", label: "Roll No" },
            { key: "name", label: "Student" },
            { key: "total", label: "Sessions" },
            { key: "present", label: "Present" },
            { key: "absent", label: "Absent" },
            {
              key: "value",
              label: "Percentage",
              render: (row) => (
                <span className={row.value < 75 ? "text-red-600" : "text-green-600"}>
                  {row.value}%
                </span>
              ),
            },
          ]}
          rows={studentRows}
          empty="No sessions recorded for this selection."
        />
      </Card>
    </>
  );
};

export default TeacherReports;
