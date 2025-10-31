export const MOCK_DATA = {
  users: [
    { id: 1, name: 'John Doe', email: 'john@student.com', role: 'student', password: 'student123' },
    { id: 2, name: 'Jane Smith', email: 'jane@student.com', role: 'student', password: 'student123' },
    { id: 3, name: 'Prof. Anderson', email: 'anderson@prof.com', role: 'admin', password: 'admin123' }
  ],
  assignments: [
    {
      id: 1,
      title: 'React Fundamentals',
      description: 'Build a component-based application',
      dueDate: '2025-11-15',
      driveLink: 'https://drive.google.com/example1',
      createdBy: 3
    },
    {
      id: 2,
      title: 'JavaScript Algorithms',
      description: 'Implement sorting algorithms',
      dueDate: '2025-11-20',
      driveLink: 'https://drive.google.com/example2',
      createdBy: 3
    }
  ],
  submissions: [
    { studentId: 1, assignmentId: 1, submitted: true },
    { studentId: 1, assignmentId: 2, submitted: false },
    { studentId: 2, assignmentId: 1, submitted: false },
    { studentId: 2, assignmentId: 2, submitted: true }
  ]
};