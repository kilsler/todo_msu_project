import { useState, useEffect } from 'react';
import api from '../api/api';

export default function LogsPage() {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userlogs, setuserLogs] = useState([]);
    useEffect(() => {
        api.get('/tools/logs/errors').then(res => {
            setLogs(res.data.logs || res.data);
            setLoading(false);
        }).catch(() => {
            setLogs([]);
            setLoading(false);
        });
        api.get('/tools/logs/users').then(res => {
            setuserLogs(res.data.logs || res.data);
            console.log(res.data.logs)
            setLoading(false);
        }).catch(() => {
            setLogs([]);
            setLoading(false);
        });

    }, []);

    if (loading) return <div className="text-center"><div className="spinner-border"></div></div>;
    return (
        <div class="accordion accordion-flush" id="accordionFlushExample">
            <div class="accordion-item">
                <h1 class="accordion-header" >
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
                        Errors Logs
                    </button>
                </h1>
                <div id="flush-collapseOne" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                    <div class="accordion-body">
                        {logs.length === 0 ? (
                            <p>No logs available</p>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-striped">
                                    <thead>
                                        <tr>
                                            <th>Time</th>
                                            <th>Method</th>
                                            <th>Url</th>
                                            <th>ErrorType</th>
                                            <th>Message</th>
                                            <th>Stack</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {logs.map((log, i) => (
                                            <tr key={i}>
                                                <td>{log.timestamp}</td>
                                                <td>{log.method}</td>
                                                <td>{log.url}</td>
                                                <td>{log.errorType}</td>
                                                <td>{log.message}</td>
                                                <td>{log.stack}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div class="accordion-item">
                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
                        Users Logs
                    </button>
                </h2>
                <div id="flush-collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                    <div class="accordion-body">
                        {userlogs.length === 0 ? (
                            <p>No user logs available</p>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-striped">
                                    <thead>
                                        <tr>
                                            <th>Time</th>
                                            <th>Message</th>
                                            <th>UserId</th>
                                            <th>Username</th>
                                            <th>Email</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {userlogs.map((log, i) => (
                                            <tr key={i}>
                                                <td>{log.timestamp}</td>
                                                <td>{log.message}</td>
                                                <td>{log.userId}</td>
                                                <td>{log.username}</td>
                                                <td>{log.email}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}