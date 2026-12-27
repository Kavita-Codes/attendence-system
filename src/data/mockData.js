export const SEED_VERSION = "ams_v1";

export const ADMIN = {
  id: "A1",
  name: "Admin",
  email: "admin@campus.edu",
  password: "admin123",
  role: "admin",
};

const mulberry32 = (seed) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const classes = [
  { id: "C1", name: "CSE - A", department: "Computer Science", year: "3rd Year", section: "A" },
  { id: "C2", name: "CSE - B", department: "Computer Science", year: "3rd Year", section: "B" },
  { id: "C3", name: "IT - A", department: "Information Technology", year: "2nd Year", section: "A" },
];

const subjects = [
  { id: "S1", name: "Data Structures", code: "CS301", department: "Computer Science", semester: "5" },
  { id: "S2", name: "Operating Systems", code: "CS302", department: "Computer Science", semester: "5" },
  { id: "S3", name: "Database Systems", code: "CS303", department: "Computer Science", semester: "5" },
  { id: "S4", name: "Computer Networks", code: "IT201", department: "Information Technology", semester: "3" },
  { id: "S5", name: "Web Technologies", code: "IT202", department: "Information Technology", semester: "3" },
];

const classSubjects = {
  C1: ["S1", "S2", "S3"],
  C2: ["S1", "S2", "S3"],
  C3: ["S4", "S5"],
};

const teachers = [
  {
    id: "T1",
    name: "Ramesh Verma",
    email: "ramesh@campus.edu",
    password: "teacher123",
    department: "Computer Science",
    phone: "9800011122",
    assignments: [
      { classId: "C1", subjectId: "S1" },
      { classId: "C2", subjectId: "S1" },
    ],
  },
  {
    id: "T2",
    name: "Sunita Rao",
    email: "sunita@campus.edu",
    password: "teacher123",
    department: "Computer Science",
    phone: "9800011133",
    assignments: [
      { classId: "C1", subjectId: "S2" },
      { classId: "C2", subjectId: "S2" },
    ],
  },
  {
    id: "T3",
    name: "Anil Kumar",
    email: "anil@campus.edu",
    password: "teacher123",
    department: "Information Technology",
    phone: "9800011144",
    assignments: [
      { classId: "C3", subjectId: "S4" },
      { classId: "C3", subjectId: "S5" },
    ],
  },
  {
    id: "T4",
    name: "Deepa Nair",
    email: "deepa@campus.edu",
    password: "teacher123",
    department: "Computer Science",
    phone: "9800011155",
    assignments: [
      { classId: "C1", subjectId: "S3" },
      { classId: "C2", subjectId: "S3" },
    ],
  },
];

const studentNames = {
  C1: ["Rahul Sharma", "Priya Singh", "Aman Gupta", "Neha Joshi", "Vikram Mehta", "Sneha Patel"],
  C2: ["Karan Malhotra", "Pooja Rani", "Arjun Desai", "Ritika Bose", "Sahil Khan", "Ananya Iyer"],
  C3: ["Rohit Yadav", "Isha Kapoor", "Manish Tiwari", "Divya Menon", "Yash Agarwal", "Tanvi Shah"],
};

const students = Object.entries(studentNames).flatMap(([classId, names]) =>
  names.map((name, index) => {
    const roll = `${classId}${String(index + 1).padStart(2, "0")}`;
    return {
      id: `ST_${classId}_${index + 1}`,
      name,
      rollNo: roll,
      email: `${name.split(" ")[0].toLowerCase()}@campus.edu`,
      password: "student123",
      classId,
      phone: `98765${String(43210 + index + classId.charCodeAt(1)).slice(0, 5)}`,
    };
  })
);

const buildSessions = () => {
  const random = mulberry32(20261224);
  const sessions = [];
  const days = [];
  const cursor = new Date();
  while (days.length < 15) {
    if (cursor.getDay() !== 0) days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() - 1);
  }

  days.forEach((day) => {
    const iso = `${day.getFullYear()}-${`${day.getMonth() + 1}`.padStart(2, "0")}-${`${day.getDate()}`.padStart(2, "0")}`;
    teachers.forEach((teacher) => {
      teacher.assignments.forEach((assignment) => {
        if (random() < 0.15) return;
        const classStudents = students.filter((s) => s.classId === assignment.classId);
        const records = classStudents.map((student) => ({
          studentId: student.id,
          status: random() < 0.85 ? "present" : "absent",
        }));
        sessions.push({
          id: `SE_${iso}_${assignment.classId}_${assignment.subjectId}`,
          date: iso,
          classId: assignment.classId,
          subjectId: assignment.subjectId,
          teacherId: teacher.id,
          records,
          marked: true,
        });
      });
    });
  });

  return sessions;
};

const buildNotifications = (sessions) => {
  const notifications = [];
  students.forEach((student) => {
    const own = sessions.filter((s) => s.classId === student.classId);
    const total = own.length;
    const present = own.filter(
      (s) => s.records.find((r) => r.studentId === student.id)?.status === "present"
    ).length;
    const value = total ? Math.round((present / total) * 100) : 0;
    if (value < 80) {
      notifications.push({
        id: `N_${student.id}_low`,
        studentId: student.id,
        title: "Low attendance alert",
        message: `Your attendance is ${value}%. Minimum required is 75%.`,
        date: new Date().toISOString().slice(0, 10),
        type: "alert",
        read: false,
      });
    }
  });
  notifications.push({
    id: "N_general",
    studentId: null,
    title: "Attendance updated",
    message: "Attendance records for the current month have been published.",
    date: new Date().toISOString().slice(0, 10),
    type: "info",
    read: false,
  });
  return notifications;
};

export const createInitialState = () => {
  const sessions = buildSessions();
  return {
    classes,
    subjects,
    classSubjects,
    teachers,
    students,
    sessions,
    notifications: buildNotifications(sessions),
    settings: {
      instituteName: "Campus Institute of Technology",
      minAttendance: 75,
      academicYear: "2026-2027",
    },
  };
};
