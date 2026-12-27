import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Button from "../../components/Button";
import DataTable from "../../components/DataTable";
import { Card, Input } from "../../components/Field";
import Modal from "../../components/Modal";
import PageHeader from "../../components/PageHeader";
import { useData } from "../../context/DataContext";

const emptyForm = { name: "", code: "", department: "", semester: "" };

const AdminSubjects = () => {
  const { subjects, addSubject, updateSubject, deleteSubject } = useData();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setError("");
    setOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      name: item.name,
      code: item.code,
      department: item.department,
      semester: item.semester,
    });
    setError("");
    setOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.code.trim()) {
      setError("Subject name and code are required.");
      return;
    }
    if (editing) updateSubject(editing.id, form);
    else addSubject(form);
    setOpen(false);
  };

  const handleDelete = (item) => {
    if (window.confirm(`Delete subject ${item.name}?`)) deleteSubject(item.id);
  };

  const columns = [
    { key: "name", label: "Subject" },
    { key: "code", label: "Code" },
    { key: "department", label: "Department" },
    { key: "semester", label: "Semester" },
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
      <PageHeader title="Subjects" subtitle="Manage subjects offered in the institute">
        <Button onClick={openAdd}>
          <Plus size={16} />
          Add Subject
        </Button>
      </PageHeader>

      <Card>
        <DataTable columns={columns} rows={subjects} />
      </Card>

      <Modal
        open={open}
        title={editing ? "Edit Subject" : "Add Subject"}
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
            label="Subject name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="Subject code"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
          />
          <Input
            label="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          />
          <Input
            label="Semester"
            value={form.semester}
            onChange={(e) => setForm({ ...form, semester: e.target.value })}
          />
        </div>
        {error && <p className="mt-3 text-[13px] font-medium text-red-600">{error}</p>}
      </Modal>
    </>
  );
};

export default AdminSubjects;
