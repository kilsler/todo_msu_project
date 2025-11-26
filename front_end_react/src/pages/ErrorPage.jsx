import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api';

export default function ErrorPage() {

    return (
        <div className="row justify-content-center">
            <div className="card">
                <div className="card-body">
                    <h2>This page does not exists</h2>
                    <div className="text-center py-5">
                        <Link to="/todos" className="btn btn-primary mt-3">Go to main page</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}