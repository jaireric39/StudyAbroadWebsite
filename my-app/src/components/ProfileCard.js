import React from 'react';
import { Link } from 'react-router-dom';

function ProfileCard({ profile }) {
    return (
        <div className="card mb-3">
            <div className="card-body">
                <h5 className="card-title">{profile.FirstName} {profile.LastName}</h5>
                <p className="card-text">Email: {profile.Email}</p>
                <p className="card-text">Department: {profile.Department}</p>
                <p className="card-text">Role: {profile.Role}</p>
                <p className="card-text">Courses: {profile.Courses}</p>
                <p className="card-text">Interests: {profile.InterestArea}</p>
                <p className="card-text">Contact: {profile.Contact}</p>
                <Link to={`/profiles/${profile.UserId}`}>Read More</Link>
            </div>
        </div>
    );
}


export default ProfileCard;