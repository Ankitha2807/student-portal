import { MOCK_DATA } from './mockData';

export const initializeData = () => {
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(MOCK_DATA.users));
  }
  if (!localStorage.getItem('assignments')) {
    localStorage.setItem('assignments', JSON.stringify(MOCK_DATA.assignments));
  }
  if (!localStorage.getItem('submissions')) {
    localStorage.setItem('submissions', JSON.stringify(MOCK_DATA.submissions));
  }
};

export const getUsers = () => {
  return JSON.parse(localStorage.getItem('users') || '[]');
};

export const getAssignments = () => {
  return JSON.parse(localStorage.getItem('assignments') || '[]');
};

export const getSubmissions = () => {
  return JSON.parse(localStorage.getItem('submissions') || '[]');
};

export const saveAssignments = (assignments) => {
  localStorage.setItem('assignments', JSON.stringify(assignments));
};

export const saveSubmissions = (submissions) => {
  localStorage.setItem('submissions', JSON.stringify(submissions));
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

export const saveCurrentUser = (user) => {
  localStorage.setItem('currentUser', JSON.stringify(user));
};

export const removeCurrentUser = () => {
  localStorage.removeItem('currentUser');
};