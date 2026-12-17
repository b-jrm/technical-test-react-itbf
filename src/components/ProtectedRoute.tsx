import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { authService } from '../services/authService';

export default function ProtectedRoute() {

    const [authenticated, setAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {

        authService.me()
            .then(() => setAuthenticated(true))
            .catch(() => {
                localStorage.removeItem('auth_token');
                setAuthenticated(false);
            });

    }, []);

    if (authenticated === null) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
            </div>
        );
    }

    return authenticated
        ? <Outlet />
        : <Navigate to="/login" replace />;
}