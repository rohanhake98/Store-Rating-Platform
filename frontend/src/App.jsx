import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AdminDashboard from './pages/AdminDashboard';
import UserDetailPage from './pages/UserDetailPage';
import StoreListing from './pages/StoreListing';
import OwnerDashboard from './pages/OwnerDashboard';
import UpdatePasswordPage from './pages/UpdatePasswordPage';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;

  return children;
};

const HomeRedirect = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (user.role === 'admin') return <Navigate to="/admin" />;
  if (user.role === 'store_owner') return <Navigate to="/owner" />;
  return <Navigate to="/user" />;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            
            <Route path="/admin" element={
              <ProtectedRoute roles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/users/:id" element={
              <ProtectedRoute roles={['admin']}>
                <UserDetailPage />
              </ProtectedRoute>
            } />
            
            <Route path="/user" element={
              <ProtectedRoute roles={['normal_user']}>
                <StoreListing />
              </ProtectedRoute>
            } />
            
            <Route path="/owner" element={
              <ProtectedRoute roles={['store_owner']}>
                <OwnerDashboard />
              </ProtectedRoute>
            } />

            <Route path="/update-password" element={
              <ProtectedRoute>
                <UpdatePasswordPage />
              </ProtectedRoute>
            } />
            
            <Route path="/" element={<HomeRedirect />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
