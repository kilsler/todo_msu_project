import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const isAdmin = () => {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.role === 'admin';
        } catch (e) {
            return false;
        }
    };

    if (!token) return null;

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
            <div className="container">
                <Link className="navbar-brand" to="/todos">TodoApp</Link>
                <div className="navbar-nav ms-auto">
                    <Link className="nav-link" to="/todos">My Todos</Link>
                    <Link className="nav-link" to="/create">Create</Link>
                    <Link className="nav-link" to="/profile">Profile</Link>
                    {isAdmin() && (<Link className="nav-link" to="/logs">Logs (Admin)</Link>
                    )}
                    <button className="btn btn-outline-light ms-3" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}