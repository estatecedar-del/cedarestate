import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Client Components
import Home from './components/client/Home';
import Properties from './components/client/Properties';
import PropertyDetail from './components/client/PropertyDetail';

// Admin Components
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import PropertyForm from './components/admin/PropertyForm';
import PropertyList from './components/admin/PropertyList';
import StaffManagement from './components/admin/StaffManagement';

// Staff Components
import StaffLogin from './components/staff/StaffLogin';
import StaffDashboard from './components/staff/StaffDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Client Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/property/:id" element={<PropertyDetail />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/properties" element={<PropertyList />} />
          <Route path="/admin/properties/new" element={<PropertyForm />} />
          <Route path="/admin/properties/edit/:id" element={<PropertyForm />} />
          <Route path="/admin/staff" element={<StaffManagement />} />

          {/* Staff Routes */}
          <Route path="/staff/login" element={<StaffLogin />} />
          <Route path="/staff/dashboard" element={<StaffDashboard />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;