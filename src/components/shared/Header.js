import React from 'react';
import { LogOut, BookOpen, BarChart3 } from 'lucide-react';

const Header = ({ title, userName, role, onLogout }) => {
  const isAdmin = role === 'admin';
  
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 ${isAdmin ? 'bg-purple-600' : 'bg-indigo-600'} rounded-lg flex items-center justify-center`}>
              {isAdmin ? (
                <BarChart3 className="w-6 h-6 text-white" />
              ) : (
                <BookOpen className="w-6 h-6 text-white" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{title}</h1>
              <p className="text-sm text-gray-600">Welcome, {userName}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;