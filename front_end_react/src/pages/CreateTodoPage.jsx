import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

export default function CreateTodoPage() {
    const [form, setForm] = useState({
        title: '',
        category_id: '',
        due_date: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/todo', form);
            navigate('/todos');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create todo');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
                <div className="card">
                    <div className="card-header">
                        <h3>Create New Todo</h3>
                    </div>
                    <div className="card-body">
                        {error && <div className="alert alert-danger">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Title *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={form.title}
                                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                                    required
                                />
                            </div>

                            {/* NEW SELECT FIELD */}
                            <div className="mb-3">
                                <label className="form-label">Category (optional)</label>
                                <select
                                    className="form-select"
                                    value={form.category_id}
                                    onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                                >
                                    <option value="">No category</option>
                                    <option value="1">Работа</option>
                                    <option value="2">Учёба</option>
                                    <option value="3">Личное</option>
                                    <option value="4">Покупки</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Due Date (optional)</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={form.due_date}
                                    onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                                />
                            </div>

                            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                                <button
                                    type="button"
                                    className="btn btn-secondary me-md-2"
                                    onClick={() => navigate(-1)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" disabled={loading}>
                                    {loading ? 'Creating...' : 'Create Todo'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
