import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

const AppRoutes = () => {
  const isAuth = !!localStorage.getItem('token');

  return (
    <Routes>
  <Route path="/signin" element={<Signin onSignin={() => window.location.reload()} />} />
  <Route path="/signup" element={<Signup onSignup={() => window.location.reload()} />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
  <Route path="*" element={<Navigate to={isAuth ? '/' : '/signin'} replace />} />
    </Routes>
  );
};

export default AppRoutes;
