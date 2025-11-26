import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, adminOnly = false }) => {
    const token = localStorage.getItem('token');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (payload.role !== 'admin') {
                return <Navigate to="/todos" replace />;
            }
        } catch (e) {
            localStorage.removeItem('token');
            return <Navigate to="/login" replace />;
        }
    }

    return children;
};

export default ProtectedRoute;