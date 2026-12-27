import { useMemo, useState } from "react";
import { Badge, Card } from "../../components/Field";
import DataTable from "../../components/DataTable";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { formatDate, formatDay, percent, toISODate } from "../../utils/helpers";

const periods = [
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "all", label: "All" },
];

const StudentAttendance = () => {
  const { user } = useAuth();
  const { getSubjectName, sessionsForStudent, statusOf } = useData();
  const [period, setPeriod] = useState("week");

  const sessions = sessionsForStudent(user?.id);

  const filtered = useMemo(() => {
    const today = new Date();
    const todayIso = toISODate(today);
    const weekStart = new Date(today);
    weekStart.setDate(weekStart.getDate() - 6);

    return [...sessions]
      .filter((session) => {
        if (period === "today") return session.date === todayIso;
        if (period === "week") return session.date >= toISODate(weekStart);
        if (period === "month")
          return session.date.slice(0, 7) === todayIso.slice(0, 7);
        return true;
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [sessions, period]);

  const rows = filtered.map((session) => ({
    id: session.id,
    date: session.date,
    day: formatDay(session.date),
    subject: getSubjectName(session.subjectId),
    status: statusOf(session, user?.id),
  }));

  const present = rows.filter((row) => row.status === "present").length;

  return (
    <>
      <PageHeader title="My Attendance" subtitle={`${rows.length} sessions in this period`} />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <StatCard label="Present" value={present} />
        <StatCard label="Absent" value={rows.length - present} tone="red" />
        <StatCard label="Percentage" value={`${percent(present, rows.length)}%`} />
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {periods.map((item) => (
          <button
            key={item.value}
            onClick={() => setPeriod(item.value)}
            className={`rounded-lg border px-3 py-1.5 text-[13px] font-medium ${
              period === item.value
                ? "border-green-600 bg-green-600 text-white"
                : "border-slate-300 text-slate-600 hover:border-green-600 dark:border-[#333333] dark:text-slate-300"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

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
          empty="No attendance records in this period."
        />
      </Card>
    </>
  );
};

export default StudentAttendance;
