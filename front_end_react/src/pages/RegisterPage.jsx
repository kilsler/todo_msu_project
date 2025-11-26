import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api';

export default function RegisterPage() {
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await api.post('/auth/register', form);

            navigate('/login');
        } catch (err) {
            const msg = err.response?.data?.message || 'Registration failed';
            const errors = err.response?.data?.errors;

            if (errors && Array.isArray(errors)) {
                // Красиво выводим все ошибки валидации
                setError(errors.map(e => `${e.field}: ${e.message}`).join('; '));
            } else {
                setError(msg);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row justify-content-center mt-5">
            <div className="col-md-6 col-lg-5">
                <div className="card shadow">
                    <div className="card-body p-5">
                        <h2 className="text-center mb-4">Create Account</h2>

                        {error && (
                            <div className="alert alert-danger alert-dismissible fade show">
                                <strong>Error:</strong> {error}
                                <button type="button" className="btn-close" onClick={() => setError('')}></button>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Username</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter username"
                                    value={form.username}
                                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                                    required
                                    minLength="2"
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Minimum 6 chars, 1 number, 1 uppercase"
                                    value={form.password}
                                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    required
                                    minLength="6"
                                />
                                <div className="form-text">
                                    Must be at least 6 characters, contain 1 number and 1 uppercase letter
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                        Creating account...
                                    </>
                                ) : (
                                    'Register'
                                )}
                            </button>
                        </form>

                        <p className="text-center mt-4 text-muted">
                            Already have an account?{' '}
                            <Link to="/login" className="text-decoration-none">
                                Login here
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}