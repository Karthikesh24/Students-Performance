export const mockStudents = [
  { id: 1, name: "Alice Johnson", math: 85, science: 92, english: 88, attendance: 95 },
  { id: 2, name: "Bob Smith", math: 78, science: 81, english: 75, attendance: 88 },
  { id: 3, name: "Charlie Brown", math: 92, science: 95, english: 94, attendance: 98 },
  { id: 4, name: "Diana Prince", math: 88, science: 85, english: 90, attendance: 92 },
  { id: 5, name: "Evan Wright", math: 65, science: 70, english: 68, attendance: 80 },
  { id: 6, name: "Fiona Gallagher", math: 95, science: 89, english: 92, attendance: 96 }
];

export const getStoredStudents = () => {
  const stored = localStorage.getItem('studentApp_Data');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('studentApp_Data', JSON.stringify(mockStudents));
  return mockStudents;
};

// Returns all student records (from localStorage persist)
export const fetchStudents = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(getStoredStudents()), 400);
  });
};

// Returns transformed analytics array
export const fetchAnalytics = () => {
  return new Promise((resolve) => {
    const students = getStoredStudents();
    const analytics = students.map(student => ({
      name: student.name,
      Performance: Math.round((student.math + student.science + student.english) / 3),
      Attendance: student.attendance
    }));
    setTimeout(() => resolve(analytics), 600);
  });
};

// Adds a student to localStorage 
export const addStudent = (studentData) => {
  return new Promise((resolve) => {
    const students = getStoredStudents();
    const newStudent = {
      id: Date.now(), // Generate unique ID
      ...studentData
    };
    students.push(newStudent);
    localStorage.setItem('studentApp_Data', JSON.stringify(students));
    
    // Slight mockup latency
    setTimeout(() => resolve(newStudent), 300);
  });
};
