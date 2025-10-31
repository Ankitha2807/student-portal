import React, { useState, useEffect } from 'react';
import { Plus, BarChart3 } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { getAssignments, getSubmissions, getUsers, saveAssignments } from '../../utils/localStorage';
import Header from '../shared/Header';
import ProgressBar from '../shared/ProgressBar';
import CreateAssignmentModal from './CreateAssignmentModal';
import SubmissionProgress from './SubmissionProgress';

const AdminDashboard = () => {
  const { currentUser, logout } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [students, setStudents] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    title: '',
    description: '',
    dueDate: '',
    driveLink: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allAssignments = getAssignments();
    const myAssignments = allAssignments.filter(a => a.createdBy === currentUser.id);
    const allSubmissions = getSubmissions();
    const allUsers = getUsers();
    const studentUsers = allUsers.filter(u => u.role === 'student');

    setAssignments(myAssignments);
    setSubmissions(allSubmissions);
    setStudents(studentUsers);
  };

  const handleCreateAssignment = () => {
    const allAssignments = getAssignments();
    const newId = Math.max(0, ...allAssignments.map(a => a.id)) + 1;

    const assignment = {
      id: newId,
      ...newAssignment,
      createdBy: currentUser.id
    };

    allAssignments.push(assignment);
    saveAssignments(allAssignments);

    setNewAssignment({ title: '', description: '', dueDate: '', driveLink: '' });
    setShowCreateModal(false);
    loadData();
  };

  const getStudentSubmissionRate = (assignmentId) => {
    const submitted = submissions.filter(s => s.assignmentId === assignmentId && s.submitted).length;
    const total = students.length;
    return total > 0 ? Math.round((submitted / total) * 100) : 0;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Admin Portal" userName={currentUser.name} role="admin" onLogout={logout} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Assignment Management</h2>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium shadow-lg"
          >
            <Plus className="w-5 h-5" />
            <span>Create Assignment</span>
          </button>
        </div>

        <div className="space-y-6">
          {assignments.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 mb-4">No assignments created yet</p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Create Your First Assignment</span>
              </button>
            </div>
          ) : (
            assignments.map(assignment => {
              const submissionRate = getStudentSubmissionRate(assignment.id);
              return (
                <div key={assignment.id} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{assignment.title}</h3>
                    <p className="text-gray-600 mb-3">{assignment.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="text-gray-500">
                        Due: {new Date(assignment.dueDate).toLocaleDateString()}
                      </span>
                      <a
                        href={assignment.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-600 hover:text-purple-700 font-medium"
                      >
                        View Drive Link →
                      </a>
                    </div>
                  </div>

                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Overall Submission Rate</span>
                      <span className="text-lg font-bold text-purple-600">{submissionRate}%</span>
                    </div>
                    <ProgressBar percentage={submissionRate} color="purple" />
                  </div>

                  <SubmissionProgress
                    students={students}
                    submissions={submissions}
                    assignmentId={assignment.id}
                  />
                </div>
              );
            })
          )}
        </div>
      </main>

      <CreateAssignmentModal
        show={showCreateModal}
        assignment={newAssignment}
        onChange={setNewAssignment}
        onSave={handleCreateAssignment}
        onCancel={() => setShowCreateModal(false)}
      />
    </div>
  );
};

export default AdminDashboard;
