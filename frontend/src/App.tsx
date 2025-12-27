import { Routes, Route } from 'react-router-dom';
import { LandingPage } from '@/components/landing';
import { LoginPage, RegisterPage, ForgotPasswordPage } from '@/components/auth';
import { ProtectedRoute, PublicRoute } from '@/components/auth/ProtectedRoute';
import { Dashboard } from '@/components/dashboard';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route 
                path="/login" 
                element={
                    <PublicRoute>
                        <LoginPage />
                    </PublicRoute>
                } 
            />
            <Route 
                path="/register" 
                element={
                    <PublicRoute>
                        <RegisterPage />
                    </PublicRoute>
                } 
            />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route 
                path="/dashboard" 
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                } 
            />
        </Routes>
    );
}
