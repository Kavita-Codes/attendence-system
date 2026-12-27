import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { GraduationCap, Moon, Sun } from "lucide-react";
import Button from "../components/Button";
import { Input } from "../components/Field";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useTheme } from "../context/ThemeContext";

const roles = [
  { value: "admin", label: "Admin" },
  { value: "teacher", label: "Teacher" },
  { value: "student", label: "Student" },
];

const demo = {
  admin: { email: "admin@campus.edu", password: "admin123" },
  teacher: { email: "ramesh@campus.edu", password: "teacher123" },
  student: { email: "rahul@campus.edu", password: "student123" },
};

const Login = () => {
  const { user, login } = useAuth();
  const { settings } = useData();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState(demo.admin.email);
  const [password, setPassword] = useState(demo.admin.password);
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  const pickRole = (value) => {
    setRole(value);
    setEmail(demo[value].email);
    setPassword(demo[value].password);
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password.");
      return;
    }
    const result = login(role, email, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate("/");
  };

  return (
    <div className="flex min-h-full items-center justify-center bg-slate-50 p-4 dark:bg-black">
      <button
        onClick={toggleTheme}
        className="absolute right-4 top-4 rounded-lg border border-slate-300 p-2 text-slate-600 dark:border-[#333333] dark:text-slate-200"
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 dark:border-[#262626] dark:bg-[#0a0a0a]">
        <div className="mb-5 text-center">
          <span className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white">
            <GraduationCap size={22} />
          </span>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-white">
            Smart Attendance
          </h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-400">
            {settings.instituteName}
          </p>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2">
          {roles.map((item) => (
            <button
              key={item.value}
              onClick={() => pickRole(item.value)}
              className={`rounded-lg border px-2 py-2 text-[13px] font-medium transition-colors ${
                role === item.value
                  ? "border-green-600 bg-green-600 text-white"
                  : "border-slate-300 text-slate-600 hover:border-green-600 dark:border-[#333333] dark:text-slate-300"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@campus.edu"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-[13px] font-medium text-red-600 dark:bg-[#251212] dark:text-red-400">
              {error}
            </p>
          )}

          <Button type="submit" className="w-full">
            Login
          </Button>
        </form>

      </div>
    </div>
  );
};

export default Login;
