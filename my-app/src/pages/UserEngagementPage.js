import React, { useState, useEffect } from 'react';
import NavBar from '../components/NavBar';

function UserEngagementPage() {
    const [engagementData, setEngagementData] = useState({ departments: [], highlyActiveUsers: [] });

    useEffect(() => {
        fetch('/api/user-engagement')
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    setEngagementData({
                        departments: data.data.departments,
                        highlyActiveUsers: data.data.userEngagement
                    });
                }
            })
            .catch(error => console.error('Error:', error));
    }, []);

    return (
        <div>
            <NavBar />
            <div className="container mt-4">
                <h1>User Engagement Data</h1>
                <h2>Departments with Highly Active Users</h2>
                <ul>
                    {engagementData.departments.map((dept, index) => (
                        <li key={index}>{dept.Department}: {dept.NumberOfUsers} users</li>
                    ))}
                </ul>
                <h2>Details of Highly Active Users</h2>
                <ul>
                    {engagementData.highlyActiveUsers.map((user, index) => (
                        <li key={index}>
                            UserId: {user.UserId}, 
                            Total Programs Enrolled: {user.TotalProgramsEnrolled},
                            Departments Involved: {user.DepartmentsInvolved},
                            Engagement Level: {user.EngagementLevel}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default UserEngagementPage;