import React from 'react';

function ProfileContent({ profile }) {
    return (
        <div>
            <div className="mb-3">
                <label>User ID:</label>
                <div>{profile.UserId}</div>
            </div>
            <div className="mb-3">
                <label>Email:</label>
                <div>{profile.Email}</div>
            </div>
            <div className="mb-3">
                <label>Password:</label>
                <div>********</div>
            </div>
            <div className="mb-3">
                <label>First Name:</label>
                <div>{profile.FirstName}</div>
            </div>
            <div className="mb-3">
                <label>Last Name:</label>
                <div>{profile.LastName}</div>
            </div>
            <div className="mb-3">
                <label>Role:</label>
                <div>{profile.Role}</div>
            </div>
            <div className="mb-3">
                <label>Department:</label>
                <div>{profile.Department}</div>
            </div>
            <div className="mb-3">
                <label>Courses:</label>
                <div>{profile.Courses}</div>
            </div>
            <div className="mb-3">
                <label>Contact:</label>
                <div>{profile.Contact}</div>
            </div>
            <div className="mb-3">
                <label>Interest Area:</label>
                <div>{profile.InterestArea}</div>
            </div>
        </div>
    );
}

export default ProfileContent;
