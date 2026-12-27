import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import Button from "../../components/Button";
import DataTable from "../../components/DataTable";
import { Card, Select } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { useData } from "../../context/DataContext";
import { downloadCSV, percent } from "../../utils/helpers";

const AdminReports = () => {
  const { classes, students, sessions, getClassName, getSubjectName } = useData();
  const [classFilter, setClassFilter] = useState("all");

  const report = useMemo(() => {
    const scoped = sessions.filter(
      (session) => classFilter === "all" || session.classId === classFilter
    );
    const studentRows = students
      .filter((student) => classFilter === "all" || student.classId === classFilter)
      .map((student) => {
        const own = scoped.filter((session) => session.classId === student.classId);
        const present = own.filter(
          (session) =>
            session.records.find((r) => r.studentId === student.id)?.status === "present"
        ).length;
        return {
          id: student.id,
          name: student.name,
          rollNo: student.rollNo,
          className: getClassName(student.classId),
          total: own.length,
          present,
          absent: own.length - present,
          value: percent(present, own.length),
        };
      });

    const marked = scoped.reduce((sum, s) => sum + s.records.length, 0);
    const present = scoped.reduce(
      (sum, s) => sum + s.records.filter((r) => r.status === "present").length,
      0
    );

    return { studentRows, overall: percent(present, marked), scoped };
  }, [sessions, students, classFilter, getClassName]);

  const subjectSummary = useMemo(() => {
    const map = new Map();
    report.scoped.forEach((session) => {
      const entry = map.get(session.subjectId) || { total: 0, present: 0 };
      entry.total += session.records.length;
      entry.present += session.records.filter((r) => r.status === "present").length;
      map.set(session.subjectId, entry);
    });
    return [...map.entries()].map(([subjectId, value]) => ({
      id: subjectId,
      subject: getSubjectName(subjectId),
      sessions: value.total,
      value: percent(value.present, value.total),
    }));
  }, [report.scoped, getSubjectName]);

  const handleExport = () => {
    const rows = [
      ["Roll No", "Name", "Class", "Total Sessions", "Present", "Absent", "Percentage"],
      ...report.studentRows.map((row) => [
        row.rollNo,
        row.name,
        row.className,
        row.total,
        row.present,
        row.absent,
        `${row.value}%`,
      ]),
    ];
    downloadCSV("attendance-report.csv", rows);
  };

  const studentColumns = [
    { key: "rollNo", label: "Roll No" },
    { key: "name", label: "Student" },
    { key: "className", label: "Class" },
    { key: "total", label: "Sessions" },
    { key: "present", label: "Present" },
    { key: "absent", label: "Absent" },
    {
      key: "value",
      label: "Percentage",
      render: (row) => (
        <span className={row.value < 75 ? "font-medium text-red-600" : "font-medium text-green-600"}>
          {row.value}%
        </span>
      ),
    },
  ];

  const subjectColumns = [
    { key: "subject", label: "Subject" },
    { key: "sessions", label: "Records Marked" },
    {
      key: "value",
      label: "Attendance",
      render: (row) => <span className="text-green-600">{row.value}%</span>,
    },
  ];

  return (
    <>
      <PageHeader title="Attendance Reports" subtitle="Overall and class-wise statistics">
        <Select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
          <option value="all">All classes</option>
          {classes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </Select>
        <Button variant="outline" onClick={handleExport}>
          <Download size={16} />
          Export CSV
        </Button>
      </PageHeader>

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <StatCard label="Students" value={report.studentRows.length} />
        <StatCard label="Sessions Conducted" value={report.scoped.length} />
        <StatCard label="Overall Attendance" value={`${report.overall}%`} />
      </div>

      <Card className="mb-5">
        <div className="border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
          <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
            Student-wise report
          </h3>
        </div>
        <DataTable columns={studentColumns} rows={report.studentRows} />
      </Card>

      <Card>
        <div className="border-b border-slate-200 px-4 py-3 dark:border-[#262626]">
          <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
            Subject-wise summary
          </h3>
        </div>
        <DataTable columns={subjectColumns} rows={subjectSummary} />
      </Card>
    </>
  );
};

export default AdminReports;
