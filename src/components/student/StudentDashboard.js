import React, { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { getAssignments, getSubmissions, saveSubmissions } from '../../utils/localStorage';
import Header from '../shared/Header';
import ProgressBar from '../shared/ProgressBar';
import AssignmentCard from './AssignmentCard';
import ConfirmationModal from './ConfirmationModal';

const StudentDashboard = () => {
  const { currentUser, logout } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allAssignments = getAssignments();
    const allSubmissions = getSubmissions();
    setAssignments(allAssignments);
    setSubmissions(allSubmissions.filter(s => s.studentId === currentUser.id));
  };

  const isSubmitted = (assignmentId) => {
    return submissions.some(s => s.assignmentId === assignmentId && s.submitted);
  };

  const handleSubmitClick = (assignment) => {
    setSelectedAssignment(assignment);
    setShowConfirmModal(true);
  };

  const confirmSubmission = () => {
    const allSubmissions = getSubmissions();
    const existingIndex = allSubmissions.findIndex(
      s => s.studentId === currentUser.id && s.assignmentId === selectedAssignment.id
    );

    if (existingIndex >= 0) {
      allSubmissions[existingIndex].submitted = true;
    } else {
      allSubmissions.push({
        studentId: currentUser.id,
        assignmentId: selectedAssignment.id,
        submitted: true
      });
    }

    saveSubmissions(allSubmissions);
    loadData();
    setShowConfirmModal(false);
    setSelectedAssignment(null);
  };

  const completionRate = assignments.length > 0
    ? Math.round((submissions.filter(s => s.submitted).length / assignments.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Student Portal" userName={currentUser.name} role="student" onLogout={logout} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Overview */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Your Progress</h2>
            <span className="text-2xl font-bold text-indigo-600">{completionRate}%</span>
          </div>
          <ProgressBar percentage={completionRate} color="indigo" />
          <p className="text-sm text-gray-600 mt-2">
            {submissions.filter(s => s.submitted).length} of {assignments.length} assignments completed
          </p>
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">My Assignments</h2>
          {assignments.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No assignments available yet</p>
            </div>
          ) : (
            assignments.map(assignment => (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                isSubmitted={isSubmitted(assignment.id)}
                onSubmit={handleSubmitClick}
              />
            ))
          )}
        </div>
      </main>

      {showConfirmModal && (
        <ConfirmationModal
          assignment={selectedAssignment}
          onConfirm={confirmSubmission}
          onCancel={() => setShowConfirmModal(false)}
        />
      )}
    </div>
  );
};

export default StudentDashboard;