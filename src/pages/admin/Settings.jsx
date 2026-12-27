import { useState } from "react";
import Button from "../../components/Button";
import { Card, Input } from "../../components/Field";
import PageHeader from "../../components/PageHeader";
import { useData } from "../../context/DataContext";
import { useToast } from "../../context/ToastContext";
import { useTheme } from "../../context/ThemeContext";

const AdminSettings = () => {
  const { settings, updateSettings, resetData } = useData();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const [form, setForm] = useState(settings);

  const handleSave = () => {
    updateSettings({
      ...form,
      minAttendance: Number(form.minAttendance) || 0,
    });
    showToast("Settings saved");
  };

  const handleReset = () => {
    if (window.confirm("Reset all data back to the demo records?")) {
      resetData();
      showToast("Demo data restored");
    }
  };

  return (
    <>
      <PageHeader title="System Settings" subtitle="Institute preferences and data" />

      <Card className="mb-5 max-w-xl p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Institute name"
            value={form.instituteName}
            onChange={(e) => setForm({ ...form, instituteName: e.target.value })}
          />
          <Input
            label="Academic year"
            value={form.academicYear}
            onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
          />
          <Input
            label="Minimum attendance (%)"
            type="number"
            value={form.minAttendance}
            onChange={(e) => setForm({ ...form, minAttendance: e.target.value })}
          />
        </div>
        <div className="mt-4">
          <Button onClick={handleSave}>Save Settings</Button>
        </div>
      </Card>

      <Card className="max-w-xl p-4">
        <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">Appearance</h3>
        <p className="mb-3 text-[13px] text-slate-500 dark:text-slate-400">
          Current theme: {theme === "dark" ? "Dark (black)" : "Light"}
        </p>
        <Button variant="outline" onClick={toggleTheme}>
          Switch to {theme === "dark" ? "light" : "dark"} theme
        </Button>
      </Card>

      <Card className="mt-5 max-w-xl p-4">
        <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">Data</h3>
        <p className="mb-3 text-[13px] text-slate-500 dark:text-slate-400">
          Restore the default students, teachers and attendance records.
        </p>
        <Button variant="danger" onClick={handleReset}>
          Reset demo data
        </Button>
      </Card>
    </>
  );
};

export default AdminSettings;
