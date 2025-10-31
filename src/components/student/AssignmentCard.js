import React from 'react';
import { CheckCircle, XCircle, Upload } from 'lucide-react';

const AssignmentCard = ({ assignment, isSubmitted, onSubmit }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-start gap-3">
            {isSubmitted ? (
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
            ) : (
              <XCircle className="w-6 h-6 text-gray-400 flex-shrink-0 mt-1" />
            )}
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{assignment.title}</h3>
              <p className="text-gray-600 mt-1">{assignment.description}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-sm">
                <span className="text-gray-500">
                  Due: {new Date(assignment.dueDate).toLocaleDateString()}
                </span>
                <a
                  href={assignment.driveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  View Instructions →
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-shrink-0">
          {isSubmitted ? (
            <span className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium">
              Submitted ✓
            </span>
          ) : (
            <button
              onClick={() => onSubmit(assignment)}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
            >
              <Upload className="w-4 h-4" />
              <span>Mark as Submitted</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssignmentCard;
