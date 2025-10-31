import React from 'react';
import { User } from 'lucide-react';

const SubmissionProgress = ({ students, submissions, assignmentId }) => {
  const isStudentSubmitted = (studentId) => {
    return submissions.some(s => s.studentId === studentId && s.assignmentId === assignmentId && s.submitted);
  };

  return (
    <div>
      <h4 className="text-sm font-semibold text-gray-700 mb-3">Student Submissions</h4>
      <div className="space-y-3">
        {students.map(student => {
          const submitted = isStudentSubmitted(student.id);
          const progress = submitted ? 100 : 0;
          return (
            <div key={student.id} className="flex items-center gap-4">
              <div className="flex items-center gap-3 w-48">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
                <span className="text-sm font-medium text-gray-700 truncate">
                  {student.name}
                </span>
              </div>
              <div className="flex-1 flex items-center gap-3">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      submitted ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className={`text-xs font-medium w-20 ${
                  submitted ? 'text-green-600' : 'text-gray-500'
                }`}>
                  {submitted ? 'Submitted' : 'Pending'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SubmissionProgress;