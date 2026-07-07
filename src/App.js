import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import theme from './theme';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import EnterDetails from './pages/EnterDetails';
import ViewDetails from './pages/ViewDetails';
import Mentees from './pages/Mentees';
import MenteeDetails from './pages/MenteeDetails';
import EditMenteeBasics from './pages/EditMenteeBasics';
import AddMentee from './pages/AddMentee';
import MentorUnassignedDevotees from './pages/MentorUnassignedDevotees';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminMentorsList from './pages/AdminMentorsList';
import AdminMentorMentees from './pages/AdminMentorMentees';
import AdminUnassignedDevotees from './pages/AdminUnassignedDevotees';
import AdminAllUsers from './pages/AdminAllUsers';
import AdminUserDetails from './pages/AdminUserDetails';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '100vh',
            }}
          >
            <Navbar />
            <Box component="main" sx={{ flexGrow: 1 }}>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password/:token" element={<ResetPassword />} />

                {/* Protected routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/enter-details"
                  element={
                    <ProtectedRoute>
                      <EnterDetails />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/view-details"
                  element={
                    <ProtectedRoute>
                      <ViewDetails />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/mentees"
                  element={
                    <ProtectedRoute>
                      <Mentees />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/mentees/add"
                  element={
                    <ProtectedRoute>
                      <AddMentee />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/mentees/:id"
                  element={
                    <ProtectedRoute>
                      <MenteeDetails />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/mentees/edit-basics/:id"
                  element={
                    <ProtectedRoute>
                      <EditMenteeBasics />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/mentees/unassigned"
                  element={
                    <ProtectedRoute>
                      <MentorUnassignedDevotees />
                    </ProtectedRoute>
                  }
                />

                {/* Admin routes */}
                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/mentors"
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminMentorsList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/mentors/:mentorId/mentees"
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminMentorMentees />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/unassigned-devotees"
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminUnassignedDevotees />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/users"
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminAllUsers />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/users/:userId"
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminUserDetails />
                    </ProtectedRoute>
                  }
                />

                {/* Redirect unknown routes */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Box>
            <Footer />
          </Box>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

