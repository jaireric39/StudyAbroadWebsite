import React, { useState } from 'react';
import NavBar from '../components/NavBar';

function MyAccount() {
    const userData = { // dummy data
        userId: '123456', 
        email: 'john.doe@example.com',
        password: '********',
        firstName: 'John',
        lastName: 'Doe',
        role: 'Student',
        department: 'Computer Science',
        courses: 'CS101, CS202',
        contact: '123-456-7890',
        interestArea: 'Web Development',
    };

    const [isEditing, setIsEditing] = useState(false);
    const [editedUserData, setEditedUserData] = useState({ ...userData });

    const toggleEditing = () => {
        setIsEditing(!isEditing);
    };

    const handleEditChange = (event) => {
        const { name, value } = event.target;
        setEditedUserData((prevData) => ({ ...prevData, [name]: value }));
    };

    // const saveChanges = () => {
    //     // save changes to your backend
    //     fetch(`/api/profiles/${userId}`, {
    //         method: 'PUT',
    //         headers: { 'Content-Type': 'application/json' },
    //         body: JSON.stringify({ ProfileContent: newContent })
    //     })
    //     .then(response => response.json())
    //     .then(data => {
    //         setBlog({ ...profile, ProfileContent: newContent });
    //     })
    //     .catch(error => console.error('Error:', error));
    //     setIsEditing(false);
    // };

    // const saveChanges = (event) => {
    //     event.preventDefault();

    //     console.log('Submitting the following data:', formData);

    //     fetch('/api/profiles/${userId}', {
    //         method: 'PUT',
    //         headers: {
    //             'Content-Type': 'application/json',
    //         },
    //         body: JSON.stringify(formData),
    //     })
    //         .then((response) => response.json())
    //         .then((data) => console.log(data))
    //         .catch((error) => console.error('Error:', error));
    // };
    const saveChanges = (event) => {
        event.preventDefault();
    
        console.log('Submitting the following data:', editedUserData);
    
        fetch(`/api/profiles/${userData.userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(editedUserData),
        })
            .then((response) => response.json())
            .then((data) => console.log(data))
            .catch((error) => console.error('Error:', error));
    
        setIsEditing(false);
    };
    

    return (
        <div>
            <NavBar />
            <div className="container">
                <h2 className="text-center my-4">My Account</h2>

                <div className="container">
                    <div className="mb-3">
                        <label>User ID:</label>
                        <div>{userData.userId}</div>
                    </div>
                    <div className="mb-3">
                        <label>Email:</label>
                        <div>{isEditing ? <input type="email" name="email" className="form-control" value={editedUserData.email} onChange={handleEditChange} /> : userData.email}</div>
                    </div>
                    <div className="mb-3">
                        <label>Password:</label>
                        <div>{isEditing ? <input type="password" name="password" className="form-control" value={editedUserData.password} onChange={handleEditChange} /> : '********'}</div>
                    </div>
                    <div className="mb-3">
                        <label>First Name:</label>
                        <div>{isEditing ? <input type="text" name="firstName" className="form-control" value={editedUserData.firstName} onChange={handleEditChange} /> : userData.firstName}</div>
                    </div>
                    <div className="mb-3">
                        <label>Last Name:</label>
                        <div>{isEditing ? <input type="text" name="lastName" className="form-control" value={editedUserData.lastName} onChange={handleEditChange} /> : userData.lastName}</div>
                    </div>
                    <div className="mb-3">
                        <label>Role:</label>
                        <div>{isEditing ? 
                            <select name="role" className="form-control" value={editedUserData.role} onChange={handleEditChange}>
                                <option value="Student">Student</option>
                                <option value="Professor">Professor</option>
                                <option value="Associate Professor">Associate Professor</option>
                                <option value="Assistant Professor">Assistant Professor</option>
                                <option value="Instructor">Instructor</option>
                                <option value="Lecturer">Lecturer</option>
                                <option value="Academic Professional">Academic Professional</option>
                            </select> : userData.role}</div>
                    </div>
                    <div className="mb-3">
                        <label>Department:</label>
                        <div>{isEditing ? <input type="text" name="department" className="form-control" value={editedUserData.department} onChange={handleEditChange} /> : userData.department}</div>
                    </div>
                    <div className="mb-3">
                        <label>Courses:</label>
                        <div>{isEditing ? <input type="text" name="courses" className="form-control" value={editedUserData.courses} onChange={handleEditChange} /> : userData.courses}</div>
                    </div>
                    <div className="mb-3">
                        <label>Contact:</label>
                        <div>{isEditing ? <input type="tel" name="contact" className="form-control" value={editedUserData.contact} onChange={handleEditChange} /> : userData.contact}</div>
                    </div>
                    <div className="mb-3">
                        <label>Interest Area:</label>
                        <div>{isEditing ? <input type="text" name="interestArea" className="form-control" value={editedUserData.interestArea} onChange={handleEditChange} /> : userData.interestArea}</div>
                    </div>
                </div>

                {isEditing ? (
                    <button type="button" className="btn btn-primary" onClick={saveChanges}>Save Changes</button>
                ) : (
                    <button type="button" className="btn btn-secondary" onClick={toggleEditing}>Edit Profile</button>
                )}

                {/* {isEditing ? (
                    <button type="button" className="btn btn-primary" onClick={saveChanges}>Save Changes</button>
                ) : (
                    <button type="button" className="btn btn-secondary" onClick={toggleEditing}>Edit Profile</button>
                )} */}
            </div>
        </div>
    );
}

export default MyAccount;