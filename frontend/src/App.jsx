// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Landing from "./landing/Landing.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import EventMenu from "./dashboard/EventMenu.jsx";
import Notifications from "./dashboard/Notifications.jsx";
import Profile from "./dashboard/Profile.jsx";
import NonTechClubs from "./dashboard/components/club/NonTechClubs.jsx";
import DashboardContent from "./dashboard/components/Home/ContentArea.jsx"; // Renamed ContentArea

// NEW: Import the single Layout component
import DashboardLayout from "./dashboard/DashboardLayout.jsx"; 

const getInitialUser = () => {
  const userString = localStorage.getItem("user");
  // Ensure the token exists before returning the user
  const user = userString ? JSON.parse(userString) : null;
  return user && user.token ? user : null;
};

const App = () => {
  const [user, setUser] = useState(getInitialUser);

  // Component to wrap all protected routes
  const ProtectedRoute = ({ children }) => {
    // Check if user is authenticated
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    // All protected routes are wrapped in the centralized DashboardLayout
    return <DashboardLayout user={user} setUser={setUser}>{children}</DashboardLayout>;
  };

  // Helper component for the default dashboard content
  const DashboardPage = () => <DashboardContent />;


  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        
        {/* Protected Routes (Wrapped in ProtectedRoute) */}
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/events" element={<ProtectedRoute><EventMenu /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
        
        {/* Profile Route: Must pass user and setUser props down */}
        <Route path="/profile" element={<ProtectedRoute><Profile user={user} setUser={setUser} /></ProtectedRoute>} />
        
        {/* Nested Club Route */}
        <Route path="/club/non-tech" element={<ProtectedRoute><NonTechClubs /></ProtectedRoute>} />
        
        {/* Fallback Route */}
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
      </Routes>
    </Router>
  );
};

export default App;