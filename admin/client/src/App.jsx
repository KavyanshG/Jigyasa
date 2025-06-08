import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Dashboard from './components/dashboard';
import DashboardSidebar from './components/DashboardSidebar';
import AdminAddVolunteer from './components/AdminAddVolunteer';
import AdminAddSchool from './components/AdminAddSchool';
import AdminVolunteerList from './components/AdminVolunteerList';
import ScheduleClass from './components/ScheduleClass';
import AdminSchoolList from './components/AdminSchoolList';
import VolunteerApplicationForm from './components/VolunteerApplicationForm';
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    background: {
      default: '#f5f5f5',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
          <DashboardSidebar />
          <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/add-school" element={<AdminAddSchool />} />
              <Route path="/add-volunteer" element={<AdminAddVolunteer />} />
              <Route path="/volunteers" element={<AdminVolunteerList />} />
              <Route path="/schedule" element={<ScheduleClass />} />
              <Route path="/schools" element={<AdminSchoolList />} />
              <Route path="/apply-volunteer" element={<VolunteerApplicationForm />} />
              {/* Add more routes as needed */}
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
