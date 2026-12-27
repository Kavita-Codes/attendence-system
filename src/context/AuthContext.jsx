import { createContext, useContext, useState } from "react";
import { ADMIN } from "../data/mockData";
import { useData } from "./DataContext";

const AuthContext = createContext(null);

const loadUser = () => {
  try {
    return JSON.parse(localStorage.getItem("ams_user") || "null");
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const { students, teachers } = useData();
  const [user, setUser] = useState(loadUser);

  const login = (role, email, password) => {
    const value = email.trim().toLowerCase();
    let found = null;

    if (role === "admin") {
      if (value === ADMIN.email && password === ADMIN.password) {
        found = { id: ADMIN.id, name: ADMIN.name, email: ADMIN.email, role: "admin" };
      }
    }

    if (role === "teacher") {
      const teacher = teachers.find(
        (t) => t.email.toLowerCase() === value && t.password === password
      );
      if (teacher) {
        found = {
          id: teacher.id,
          name: teacher.name,
          email: teacher.email,
          role: "teacher",
        };
      }
    }

    if (role === "student") {
      const student = students.find(
        (s) => s.email.toLowerCase() === value && s.password === password
      );
      if (student) {
        found = {
          id: student.id,
          name: student.name,
          email: student.email,
          role: "student",
          classId: student.classId,
        };
      }
    }

    if (!found) return { ok: false, error: "Invalid email or password for this role." };
    localStorage.setItem("ams_user", JSON.stringify(found));
    setUser(found);
    return { ok: true, user: found };
  };

  const logout = () => {
    localStorage.removeItem("ams_user");
    setUser(null);
  };

  const value = { user, login, logout, isAuthenticated: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
