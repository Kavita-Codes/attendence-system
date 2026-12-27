import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Button from "../../components/Button";
import { Card, Select } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import { useData } from "../../context/DataContext";

const AdminAssign = () => {
  const { teachers, classes, subjects, getClassName, getSubjectName, updateTeacher } = useData();
  const [teacherId, setTeacherId] = useState(teachers[0]?.id || "");
  const [classId, setClassId] = useState(classes[0]?.id || "");
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || "");

  const teacher = teachers.find((item) => item.id === teacherId);

  const handleAdd = () => {
    if (!teacher) return;
    const exists = teacher.assignments.some(
      (item) => item.classId === classId && item.subjectId === subjectId
    );
    if (exists) {
      window.alert("This class and subject is already assigned to the teacher.");
      return;
    }
    updateTeacher(teacher.id, {
      assignments: [...teacher.assignments, { classId, subjectId }],
    });
  };

  const handleRemove = (index) => {
    if (!teacher) return;
    updateTeacher(teacher.id, {
      assignments: teacher.assignments.filter((_, i) => i !== index),
    });
  };

  return (
    <>
      <PageHeader
        title="Assign Teachers"
        subtitle="Link teachers with classes and subjects"
      />

      <Card className="mb-5 p-4">
        <div className="grid gap-3 sm:grid-cols-4">
          <Select label="Teacher" value={teacherId} onChange={(e) => setTeacherId(e.target.value)}>
            {teachers.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
          <Select label="Class" value={classId} onChange={(e) => setClassId(e.target.value)}>
            {classes.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
          <Select
            label="Subject"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
          >
            {subjects.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
          <div className="flex items-end">
            <Button className="w-full" onClick={handleAdd}>
              <Plus size={16} />
              Assign
            </Button>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="mb-3 text-[15px] font-semibold text-slate-900 dark:text-white">
          {teacher ? `${teacher.name} assignments` : "No teacher selected"}
        </h3>
        {teacher?.assignments.length ? (
          <div className="space-y-2">
            {teacher.assignments.map((item, index) => (
              <div
                key={`${item.classId}-${item.subjectId}`}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-2 dark:border-[#262626]"
              >
                <span className="text-[14px] text-slate-700 dark:text-slate-200">
                  {getClassName(item.classId)} · {getSubjectName(item.subjectId)}
                </span>
                <button
                  onClick={() => handleRemove(index)}
                  className="rounded-md border border-slate-300 p-1.5 text-slate-500 hover:border-red-500 hover:text-red-500 dark:border-[#333333] dark:text-slate-300"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[14px] text-slate-400">No class or subject assigned yet.</p>
        )}
      </Card>
    </>
  );
};

export default AdminAssign;
