import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Button from "../../components/Button";
import DataTable from "../../components/DataTable";
import { Card, Input } from "../../components/Field";
import Modal from "../../components/Modal";
import PageHeader from "../../components/PageHeader";
import { useData } from "../../context/DataContext";

const emptyForm = {
  name: "",
  email: "",
  password: "teacher123",
  department: "Computer Science",
  phone: "",
};

const AdminTeachers = () => {
  const {
    teachers,
    getClassName,
    getSubjectName,
    addTeacher,
    updateTeacher,
    deleteTeacher,
  } = useData();
  const { search = "" } = useOutletContext() || {};
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const query = search.trim().toLowerCase();
  const rows = teachers.filter(
    (teacher) =>
      !query ||
      teacher.name.toLowerCase().includes(query) ||
      teacher.email.toLowerCase().includes(query) ||
      teacher.department.toLowerCase().includes(query)
  );

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setError("");
    setOpen(true);
  };

  const openEdit = (teacher) => {
    setEditing(teacher);
    setForm({
      name: teacher.name,
      email: teacher.email,
      password: teacher.password,
      department: teacher.department,
      phone: teacher.phone,
    });
    setError("");
    setOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required.");
      return;
    }
    if (editing) updateTeacher(editing.id, form);
    else addTeacher(form);
    setOpen(false);
  };

  const handleDelete = (teacher) => {
    if (window.confirm(`Delete ${teacher.name}?`)) deleteTeacher(teacher.id);
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "department", label: "Department" },
    { key: "phone", label: "Phone" },
    {
      key: "assignments",
      label: "Assigned",
      render: (row) =>
        row.assignments.length
          ? row.assignments
              .map((item) => `${getClassName(item.classId)} · ${getSubjectName(item.subjectId)}`)
              .join(", ")
          : "Not assigned",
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
      <PageHeader title="Teachers" subtitle={`${rows.length} faculty records`}>
        <Button onClick={openAdd}>
          <Plus size={16} />
          Add Teacher
        </Button>
      </PageHeader>

      <Card>
        <DataTable columns={columns} rows={rows} />
      </Card>

      <Modal
        open={open}
        title={editing ? "Edit Teacher" : "Add Teacher"}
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
          <Input
            label="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          />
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

export default AdminTeachers;
