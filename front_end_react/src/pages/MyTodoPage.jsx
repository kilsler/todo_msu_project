import { useState, useEffect } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';

export default function MyTodoPage() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchTodos = async () => {
        try {
            const res = await api.get('/todo');
            setTodos(res.data.data || res.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load todos');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTodos();

    }, []);

    const toggleTodo = async (id) => {
        try {
            await api.patch(`/todo/${id}/toggle`);
            setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
        } catch (err) {
            alert('Error toggling todo');
        }
    };

    const deleteTodo = async (id) => {
        if (!confirm('Delete this todo?')) return;
        try {
            await api.delete(`/todo/${id}`);
            setTodos(todos.filter(t => t.id !== id));
        } catch (err) {
            alert('Error deleting todo');
        }
    };

    if (loading) return <div className="text-center"><div className="spinner-border"></div></div>;

    return (
        <div>
            <div >
                <h1>My Todos</h1>
                <Link to="/create" className="btn btn-success">
                    <i></i> New Todo
                </Link>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {todos.length === 0 ? (
                <div className="text-center py-5">
                    <h3>No todos yet</h3>
                    <Link to="/create" className="btn btn-primary mt-3">Create your first todo</Link>
                </div>
            ) : (
                <div className="row">
                    {todos.map(todo => (
                        <div key={todo.id} className="col-md-6 col-lg-4 mb-3">
                            <div className={`card h-100 ${todo.completed ? 'border-success' : ''}`}>
                                <div className="card-body">
                                    <h5 className={`card-title ${todo.completed ? 'text-decoration-line-through text-muted' : ''}`}>
                                        {todo.title}
                                    </h5>
                                    {todo.category && <span className="badge bg-secondary me-2">{todo.category}</span>}
                                    {todo.due_date && <small className="text-muted">Due: {new Date(todo.due_date).toLocaleDateString()}</small>}
                                </div>
                                <div className="card-footer bg-transparent d-flex justify-content-between">
                                    <button
                                        onClick={() => toggleTodo(todo.id)}
                                        className={`btn btn-sm ${todo.completed ? 'btn-outline-success' : 'btn-success'}`}
                                    >
                                        {todo.completed ? 'Completed' : 'Not Completed'}
                                    </button>
                                    <button onClick={() => deleteTodo(todo.id)} className="btn btn-sm btn-danger">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}