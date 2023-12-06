import React, { useState, useEffect } from 'react';
import NavBar from '../components/NavBar';

function RecommendationsPage() {
    const [userId, setUserId] = useState('');
    const [submittedUserId, setSubmittedUserId] = useState(null);
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
        if (submittedUserId) {
            fetch(`/api/recommendations/${submittedUserId}`)
                .then(response => response.json())
                .then(data => {
                    setRecommendations(data.data || []);
                })
                .catch(error => {
                    console.error('Error fetching recommendations:', error);
                    setRecommendations([]);
                });
        }
    }, [submittedUserId]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmittedUserId(userId);
    };

    return (
        <div>
            <NavBar />
            <div className="container mt-4">
                <h1>Recommended Study Abroad Programs</h1>
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        value={userId} 
                        onChange={(e) => setUserId(e.target.value)} 
                        placeholder="Enter User ID"
                    />
                    <button type="submit">Get Recommendations</button>
                </form>
                <ul className="list-group mt-4">
                    {recommendations.map(program => (
                        <li key={program.ProgramId} className="list-group-item">
                            {program.ProgramName} - {program.Department}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default RecommendationsPage;