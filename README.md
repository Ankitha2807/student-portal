# Assignment Management Dashboard

A role-based assignment management system built with React.js and Tailwind CSS for Joineazy Frontend Internship Task.

## 🚀 Features

### Student Portal
- View all assignments
- Track submission progress
- Double-verification submission flow
- Access assignment instructions via Drive links
- Visual progress indicators

### Admin Portal
- Create and manage assignments
- View submission status for all students
- Individual progress bars per student
- Overall completion tracking

## 🛠️ Tech Stack

- **Frontend**: React.js
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: Context API + React Hooks
- **Data Storage**: localStorage (Mock Backend)

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd assignment-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🔐 Demo Credentials

### Student Account
- Email: `john@student.com`
- Password: `student123`

### Admin Account
- Email: `anderson@prof.com`
- Password: `admin123`

## 📁 Project Structure
```
assignment-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── AuthContext.js          # Authentication context & provider
│   │   │   └── LoginPage.js            # Login component
│   │   ├── student/
│   │   │   ├── StudentDashboard.js     # Student main view
│   │   │   ├── AssignmentCard.js       # Assignment display card
│   │   │   └── ConfirmationModal.js    # Submission confirmation
│   │   ├── admin/
│   │   │   ├── AdminDashboard.js       # Admin main view
│   │   │   ├── CreateAssignmentModal.js # Assignment creation
│   │   │   └── SubmissionProgress.js   # Student progress tracking
│   │   └── shared/
│   │       ├── Header.js               # Reusable header
│   │       └── ProgressBar.js          # Reusable progress bar
│   ├── utils/
│   │   ├── mockData.js                 # Mock data
│   │   └── localStorage.js             # LocalStorage utilities
│   ├── App.js                          # Main app component
│   ├── index.js                        # Entry point
│   └── index.css                       # Global styles
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🏗️ Architecture Overview

### Component Structure
- **AuthContext**: Global authentication state management
- **LoginPage**: User authentication interface
- **StudentDashboard**: Student view with assignments
- **AdminDashboard**: Admin view with tracking
- **Shared Components**: Reusable UI elements

### Data Flow
1. Mock data initialized in localStorage
2. Context API for global auth state
3. Components read/write to localStorage
4. Role-based data filtering

## ✨ Key Features

### Double-Verification Flow
Students confirm submission through modal before marking complete.

### Role-Based Access
- Students: View only their assignments
- Admins: Track all student progress

### Progress Tracking
- Visual progress bars
- Real-time status updates
- Color-coded indicators

## 🎨 Design Decisions

1. **Modular Architecture**: Separated components for maintainability
2. **Utility Functions**: Centralized localStorage operations
3. **Shared Components**: Reusable UI elements
4. **Color Coding**: Indigo for students, Purple for admins
5. **Responsive Design**: Mobile-first Tailwind approach

## 🚀 Deployment

### Vercel
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
# Upload build folder
```

## 📝 Component Details

### Auth Components
- `AuthContext.js`: Manages login/logout, user state
- `LoginPage.js`: Login form with validation

### Student Components
- `StudentDashboard.js`: Main student interface
- `AssignmentCard.js`: Individual assignment display
- `ConfirmationModal.js`: Submission confirmation dialog

### Admin Components
- `AdminDashboard.js`: Main admin interface
- `CreateAssignmentModal.js`: Assignment creation form
- `SubmissionProgress.js`: Student progress visualization

### Shared Components
- `Header.js`: Reusable page header
- `ProgressBar.js`: Reusable progress indicator

### Utils
- `mockData.js`: Initial data structure
- `localStorage.js`: Storage operations

## 🧪 Testing

1. **Student Flow**: Login → View → Submit → Confirm
2. **Admin Flow**: Login → Create → Track Progress

## 👨‍💻 Author

[Your Name]
- Email: [Your Email]
- GitHub: [Your GitHub]
