import { useState, useEffect } from 'react';
import api from '../api/api';

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get('/auth/profile');
                setUser(res.data.data || res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    if (loading) return <div className="text-center"><div className="spinner-border"></div></div>;

    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <div className="card">
                    <div className="card-header">
                        <h3>Profile</h3>
                    </div>
                    <div className="card-body">
                        {user ? (
                            <>
                                <p><strong>Username:</strong> {user.username}</p>
                                <p><strong>Email:</strong> {user.email}</p>
                                <p><strong>Member since:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
                            </>
                        ) : (
                            <p>Failed to load profile</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}