import DataTable from "../../components/DataTable";
import { Card } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";

const StudentSubjects = () => {
  const { user } = useAuth();
  const { getStudent, subjectsOfClass, subjectStats, settings } = useData();

  const student = getStudent(user?.id);
  const rows = student
    ? subjectsOfClass(student.classId).map((subject) => ({
        id: subject.id,
        name: subject.name,
        code: subject.code,
        ...subjectStats(user.id, subject.id),
      }))
    : [];

  return (
    <>
      <PageHeader
        title="Subject-wise Attendance"
        subtitle={`Minimum required attendance is ${settings.minAttendance}%`}
      />

      <Card>
        <DataTable
          columns={[
            { key: "name", label: "Subject" },
            { key: "code", label: "Code" },
            { key: "total", label: "Sessions" },
            { key: "present", label: "Present" },
            { key: "absent", label: "Absent" },
            {
              key: "value",
              label: "Percentage",
              render: (row) => (
                <span
                  className={`font-medium ${
                    row.value < settings.minAttendance ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {row.value}%
                </span>
              ),
            },
          ]}
          rows={rows}
          empty="No subjects found for your class."
        />
      </Card>
    </>
  );
};

export default StudentSubjects;
