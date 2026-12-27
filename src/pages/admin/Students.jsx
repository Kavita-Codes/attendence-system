import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Button from "../../components/Button";
import DataTable from "../../components/DataTable";
import { Card, Input, Select } from "../../components/Field";
import Modal from "../../components/Modal";
import PageHeader from "../../components/PageHeader";
import { useData } from "../../context/DataContext";

const emptyForm = {
  name: "",
  rollNo: "",
  email: "",
  password: "student123",
  classId: "C1",
  phone: "",
};

const AdminStudents = () => {
  const { students, classes, getClassName, addStudent, updateStudent, deleteStudent, studentStats } =
    useData();
  const { search = "" } = useOutletContext() || {};
  const [classFilter, setClassFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const query = search.trim().toLowerCase();
  const rows = students.filter((student) => {
    const matchClass = classFilter === "all" || student.classId === classFilter;
    const matchQuery =
      !query ||
      student.name.toLowerCase().includes(query) ||
      student.rollNo.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query);
    return matchClass && matchQuery;
  });

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setError("");
    setOpen(true);
  };

  const openEdit = (student) => {
    setEditing(student);
    setForm({
      name: student.name,
      rollNo: student.rollNo,
      email: student.email,
      password: student.password,
      classId: student.classId,
      phone: student.phone,
    });
    setError("");
    setOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.rollNo.trim() || !form.email.trim()) {
      setError("Name, roll number and email are required.");
      return;
    }
    if (editing) updateStudent(editing.id, form);
    else addStudent(form);
    setOpen(false);
  };

  const handleDelete = (student) => {
    if (window.confirm(`Delete ${student.name}? Attendance records will also be removed.`)) {
      deleteStudent(student.id);
    }
  };

  const columns = [
    { key: "rollNo", label: "Roll No" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    {
      key: "classId",
      label: "Class",
      render: (row) => getClassName(row.classId),
    },
    {
      key: "attendance",
      label: "Attendance",
      render: (row) => {
        const stats = studentStats(row.id);
        return (
          <span className={stats.value < 75 ? "font-medium text-red-600" : "text-green-600"}>
            {stats.value}%
          </span>
        );
      },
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

  return (
    <>
      <PageHeader title="Students" subtitle={`${rows.length} student records`}>
        <Select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
          <option value="all">All classes</option>
          {classes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </Select>
        <Button onClick={openAdd}>
          <Plus size={16} />
          Add Student
        </Button>
      </PageHeader>

      <Card>
        <DataTable columns={columns} rows={rows} />
      </Card>

      <Modal
        open={open}
        title={editing ? "Edit Student" : "Add Student"}
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>{editing ? "Update" : "Save"}</Button>
          </>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="Roll number"
            value={form.rollNo}
            onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <Input
            label="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <Select
            label="Class"
            value={form.classId}
            onChange={(e) => setForm({ ...form, classId: e.target.value })}
          >
            {classes.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
          <Input
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
        {error && <p className="mt-3 text-[13px] font-medium text-red-600">{error}</p>}
      </Modal>
    </>
  );
};

export default AdminStudents;
