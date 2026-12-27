import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createInitialState, SEED_VERSION } from "../data/mockData";
import { percent, uid } from "../utils/helpers";

const DataContext = createContext(null);

const loadState = () => {
  try {
    const raw = localStorage.getItem("ams_data");
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (parsed.version !== SEED_VERSION) return createInitialState();
    return parsed;
  } catch {
    return createInitialState();
  }
};

export const DataProvider = ({ children }) => {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    localStorage.setItem("ams_data", JSON.stringify({ ...state, version: SEED_VERSION }));
  }, [state]);

  const value = useMemo(() => {
    const { students, teachers, classes, subjects, sessions, notifications, settings } = state;

    const getStudent = (id) => students.find((s) => s.id === id);
    const getTeacher = (id) => teachers.find((t) => t.id === id);
    const getClass = (id) => classes.find((c) => c.id === id);
    const getSubject = (id) => subjects.find((s) => s.id === id);
    const getClassName = (id) => getClass(id)?.name || "-";
    const getSubjectName = (id) => getSubject(id)?.name || "-";

    const sessionsForClass = (classId) => sessions.filter((s) => s.classId === classId);
    const sessionsForTeacher = (teacherId) =>
      sessions.filter((s) => s.teacherId === teacherId);
    const sessionsForStudent = (studentId) => {
      const student = getStudent(studentId);
      if (!student) return [];
      return sessions.filter((s) => s.classId === student.classId);
    };

    const statusOf = (session, studentId) =>
      session.records.find((r) => r.studentId === studentId)?.status;

    const studentStats = (studentId) => {
      const list = sessionsForStudent(studentId);
      const total = list.length;
      const present = list.filter((s) => statusOf(s, studentId) === "present").length;
      return { total, present, absent: total - present, value: percent(present, total) };
    };

    const subjectStats = (studentId, subjectId) => {
      const list = sessionsForStudent(studentId).filter((s) => s.subjectId === subjectId);
      const total = list.length;
      const present = list.filter((s) => statusOf(s, studentId) === "present").length;
      return { total, present, absent: total - present, value: percent(present, total) };
    };

    const classStats = (classId) => {
      const list = sessionsForClass(classId);
      const marked = list.reduce((sum, s) => sum + s.records.length, 0);
      const present = list.reduce(
        (sum, s) => sum + s.records.filter((r) => r.status === "present").length,
        0
      );
      return { sessions: list.length, value: percent(present, marked) };
    };

    const teacherStats = (teacherId) => {
      const list = sessionsForTeacher(teacherId);
      const marked = list.reduce((sum, s) => sum + s.records.length, 0);
      const present = list.reduce(
        (sum, s) => sum + s.records.filter((r) => r.status === "present").length,
        0
      );
      return { sessions: list.length, value: percent(present, marked) };
    };

    const studentsOfClass = (classId) => students.filter((s) => s.classId === classId);

    const subjectsOfClass = (classId) => {
      const assignments = teachers
        .flatMap((t) => t.assignments)
        .filter((a) => a.classId === classId);
      const ids = [...new Set(assignments.map((a) => a.subjectId))];
      return subjects.filter((s) => ids.includes(s.id));
    };

    const notificationsForStudent = (studentId) =>
      notifications.filter((n) => !n.studentId || n.studentId === studentId);

    const lowAttendanceStudents = (classId) =>
      studentsOfClass(classId)
        .map((student) => ({ student, stats: studentStats(student.id) }))
        .filter((item) => item.stats.total > 0 && item.stats.value < settings.minAttendance);

    const setPart = (key, updater) =>
      setState((prev) => ({ ...prev, [key]: updater(prev[key]) }));

    const addRecord = (key, prefix, record) =>
      setPart(key, (list) => [...list, { ...record, id: uid(prefix) }]);

    const updateRecord = (key, id, patch) =>
      setPart(key, (list) => list.map((item) => (item.id === id ? { ...item, ...patch } : item)));

    const removeRecord = (key, id) =>
      setPart(key, (list) => list.filter((item) => item.id !== id));

    return {
      state,
      students,
      teachers,
      classes,
      subjects,
      sessions,
      notifications,
      settings,
      getStudent,
      getTeacher,
      getClass,
      getSubject,
      getClassName,
      getSubjectName,
      sessionsForClass,
      sessionsForTeacher,
      sessionsForStudent,
      statusOf,
      studentStats,
      subjectStats,
      classStats,
      teacherStats,
      studentsOfClass,
      subjectsOfClass,
      notificationsForStudent,
      lowAttendanceStudents,
      addStudent: (record) => addRecord("students", "ST", record),
      updateStudent: (id, patch) => updateRecord("students", id, patch),
      deleteStudent: (id) => {
        setPart("students", (list) => list.filter((item) => item.id !== id));
        setPart("sessions", (list) =>
          list.map((session) => ({
            ...session,
            records: session.records.filter((r) => r.studentId !== id),
          }))
        );
      },
      addTeacher: (record) => addRecord("teachers", "T", { assignments: [], ...record }),
      updateTeacher: (id, patch) => updateRecord("teachers", id, patch),
      deleteTeacher: (id) => removeRecord("teachers", id),
      addClass: (record) => addRecord("classes", "C", record),
      updateClass: (id, patch) => updateRecord("classes", id, patch),
      deleteClass: (id) => removeRecord("classes", id),
      addSubject: (record) => addRecord("subjects", "S", record),
      updateSubject: (id, patch) => updateRecord("subjects", id, patch),
      deleteSubject: (id) => removeRecord("subjects", id),
      saveSession: (session) => {
        const existing = sessions.find(
          (s) =>
            s.date === session.date &&
            s.classId === session.classId &&
            s.subjectId === session.subjectId
        );
        if (existing) {
          updateRecord("sessions", existing.id, {
            records: session.records,
            teacherId: session.teacherId,
            marked: true,
            updatedAt: new Date().toISOString(),
          });
          return existing.id;
        }
        const id = uid("SE");
        setPart("sessions", (list) => [...list, { ...session, id, marked: true }]);
        return id;
      },
      updateSessionRecords: (id, records) => updateRecord("sessions", id, { records }),
      deleteSession: (id) => removeRecord("sessions", id),
      addNotification: (record) => addRecord("notifications", "N", record),
      markNotificationRead: (id) =>
        updateRecord("notifications", id, { read: true }),
      updateSettings: (patch) => setPart("settings", (prev) => ({ ...prev, ...patch })),
      resetData: () => setState(createInitialState()),
    };
  }, [state]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => useContext(DataContext);
