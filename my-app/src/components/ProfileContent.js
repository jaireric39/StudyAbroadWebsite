import React from 'react';

function ProfileContent({ profile }) {
    return (
        <div>
            <div className="mb-3">
                <label>User ID:</label>
                <div>{profile.userId}</div>
            </div>
            <div className="mb-3">
                <label>Email:</label>
                <div>{profile.email}</div>
            </div>
            <div className="mb-3">
                <label>Password:</label>
                <div>********</div>
            </div>
            <div className="mb-3">
                <label>First Name:</label>
                <div>{profile.firstName}</div>
            </div>
            <div className="mb-3">
                <label>Last Name:</label>
                <div>{profile.lastName}</div>
            </div>
            <div className="mb-3">
                <label>Role:</label>
                <div>{profile.role}</div>
            </div>
            <div className="mb-3">
                <label>Department:</label>
                <div>{profile.department}</div>
            </div>
            <div className="mb-3">
                <label>Courses:</label>
                <div>{profile.courses}</div>
            </div>
            <div className="mb-3">
                <label>Contact:</label>
                <div>{profile.contact}</div>
            </div>
            <div className="mb-3">
                <label>Interest Area:</label>
                <div>{profile.interestArea}</div>
            </div>
        </div>
    );
}

export default ProfileContent;
