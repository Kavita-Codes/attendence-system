import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Button from "../../components/Button";
import DataTable from "../../components/DataTable";
import { Card, Input } from "../../components/Field";
import Modal from "../../components/Modal";
import PageHeader from "../../components/PageHeader";
import { useData } from "../../context/DataContext";

const emptyForm = { name: "", department: "", year: "", section: "" };

const AdminClasses = () => {
  const { classes, studentsOfClass, classStats, addClass, updateClass, deleteClass } = useData();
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
      department: item.department,
      year: item.year,
      section: item.section,
    });
    setError("");
    setOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.department.trim()) {
      setError("Class name and department are required.");
      return;
    }
    if (editing) updateClass(editing.id, form);
    else addClass(form);
    setOpen(false);
  };

  const handleDelete = (item) => {
    if (window.confirm(`Delete class ${item.name}?`)) deleteClass(item.id);
  };

  const columns = [
    { key: "name", label: "Class" },
    { key: "department", label: "Department" },
    { key: "year", label: "Year" },
    { key: "section", label: "Section" },
    {
      key: "students",
      label: "Students",
      render: (row) => studentsOfClass(row.id).length,
    },
    {
      key: "attendance",
      label: "Avg. Attendance",
      render: (row) => {
        const stats = classStats(row.id);
        return <span className="text-green-600">{stats.value}%</span>;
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
      <PageHeader title="Classes" subtitle="Manage classes, departments and sections">
        <Button onClick={openAdd}>
          <Plus size={16} />
          Add Class
        </Button>
      </PageHeader>

      <Card>
        <DataTable columns={columns} rows={classes} />
      </Card>

      <Modal
        open={open}
        title={editing ? "Edit Class" : "Add Class"}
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
            label="Class name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          />
          <Input
            label="Year"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
          />
          <Input
            label="Section"
            value={form.section}
            onChange={(e) => setForm({ ...form, section: e.target.value })}
          />
        </div>
        {error && <p className="mt-3 text-[13px] font-medium text-red-600">{error}</p>}
      </Modal>
    </>
  );
};

export default AdminClasses;
