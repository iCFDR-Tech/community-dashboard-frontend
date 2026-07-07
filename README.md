# Community Dashboard v2 - Frontend

React frontend for Community Dashboard v2 - Devotee Management System

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
- The `.env` file is already configured with default settings
- Backend API URL: `http://localhost:5000/api`

3. Start development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Features

### Public Pages
- **Landing Page**: Hero slideshow, features, about us, and contact sections
- **Sign In**: Email and password authentication
- **Sign Up**: Registration with basic devotee information

### Protected Pages (After Login)
- **Dashboard**: Welcome page with quick actions and profile overview
- **Enter Full Details**: Multi-step form to complete full profile
  - Step 1: Personal Information
  - Step 2: Address Details
  - Step 3: Documents Upload
  - Step 4: Professional Info & Emergency Contact
- **View Details**: Display complete profile with edit option

### Mentor Features (For Mentors Only)
- **Mentees List**: View all mentees in a table
- **Mentee Details**: View detailed information about a mentee
- **Add Mentee**: Create new mentee account

## Tech Stack

- React 18
- Material-UI (MUI) 5
- React Router v6
- Axios
- Context API for state management

## Project Structure

```
src/
├── components/         # Reusable components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── ProtectedRoute.js
│   └── steps/         # Multi-step form components
├── context/           # React Context providers
│   └── AuthContext.js
├── pages/             # Page components
│   ├── Landing.js
│   ├── SignIn.js
│   ├── SignUp.js
│   ├── Dashboard.js
│   ├── EnterDetails.js
│   ├── ViewDetails.js
│   ├── Mentees.js
│   ├── MenteeDetails.js
│   └── AddMentee.js
├── services/          # API services
│   └── api.js
├── utils/             # Utility functions
│   ├── enums.js
│   └── validation.js
├── theme.js           # MUI theme configuration
├── App.js             # Main app component with routing
└── index.js           # App entry point
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Color Theme

The app uses a Krishna-themed color palette:
- Primary: Saffron/Orange (#ff6f00)
- Secondary: Blue (#1976d2)
- Success: Green (#4caf50)

