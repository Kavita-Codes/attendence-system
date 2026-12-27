import { useState } from "react";
import { Download } from "lucide-react";
import Button from "../../components/Button";
import DataTable from "../../components/DataTable";
import { Badge, Card, Select } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { downloadCSV, excelText, formatDate, formatDay } from "../../utils/helpers";

const StudentHistory = () => {
  const { user } = useAuth();
  const { getStudent, getSubjectName, subjectsOfClass, sessionsForStudent, statusOf } = useData();
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const student = getStudent(user?.id);
  const subjects = student ? subjectsOfClass(student.classId) : [];

  const rows = [...sessionsForStudent(user?.id)]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((session) => ({
      id: session.id,
      date: session.date,
      day: formatDay(session.date),
      subjectId: session.subjectId,
      subject: getSubjectName(session.subjectId),
      status: statusOf(session, user?.id),
    }))
    .filter((row) => subjectFilter === "all" || row.subjectId === subjectFilter)
    .filter((row) => statusFilter === "all" || row.status === statusFilter);

  const handleExport = () => {
    const data = [
      ["Date", "Day", "Subject", "Status"],
      ...rows.map((row) => [
        excelText(formatDate(row.date)),
        row.day,
        row.subject,
        row.status,
      ]),
    ];
    downloadCSV("my-attendance-history.csv", data);
  };

  return (
    <>
      <PageHeader title="Attendance History" subtitle={`${rows.length} records`}>
        <Select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
          <option value="all">All subjects</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </Select>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All status</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </Select>
        <Button variant="outline" onClick={handleExport}>
          <Download size={16} />
          Export CSV
        </Button>
      </PageHeader>

      <Card>
        <DataTable
          columns={[
            { key: "date", label: "Date", render: (row) => formatDate(row.date) },
            { key: "day", label: "Day" },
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
          rows={rows}
          empty="No attendance records found."
        />
      </Card>
    </>
  );
};

export default StudentHistory;
