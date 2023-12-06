import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';

function MyAccount() {
    const userData = {
        username: 'john_doe',
        email: 'john.doe@example.com',
        password: '********', // Displayed in editing mode for illustration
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

    const saveChanges = () => {
        // Save changes to your backend
        Object.assign(userData, editedUserData);
        setIsEditing(false);
    };

    return (
        <div>
            <NavBar />
            <div style={{ maxWidth: '600px', margin: 'auto', padding: '20px' }}>
                <h2>My Account</h2>

                <div className="profile-info">
                    <div className="profile-field">
                        <label>Username:</label>
                        <div>{isEditing ? <input type="text" name="username" value={editedUserData.username} onChange={handleEditChange} /> : userData.username}</div>
                    </div>
                    <div className="profile-field">
                        <label>Email:</label>
                        <div>{isEditing ? <input type="email" name="email" value={editedUserData.email} onChange={handleEditChange} /> : userData.email}</div>
                    </div>
                    <div className="profile-field">
                        <label>Password:</label>
                        <div>{isEditing ? <input type="password" name="password" value={editedUserData.password} onChange={handleEditChange} /> : '********'}</div>
                    </div>
                    <div className="profile-field">
                        <label>First Name:</label>
                        <div>{isEditing ? <input type="text" name="firstName" value={editedUserData.firstName} onChange={handleEditChange} /> : userData.firstName}</div>
                    </div>
                    <div className="profile-field">
                        <label>Last Name:</label>
                        <div>{isEditing ? <input type="text" name="lastName" value={editedUserData.lastName} onChange={handleEditChange} /> : userData.lastName}</div>
                    </div>
                    <div className="profile-field">
                        <label>Role:</label>
                        <div>{isEditing ? <input type="text" name="role" value={editedUserData.role} onChange={handleEditChange} /> : userData.role}</div>
                    </div>
                    <div className="profile-field">
                        <label>Department:</label>
                        <div>{isEditing ? <input type="text" name="department" value={editedUserData.department} onChange={handleEditChange} /> : userData.department}</div>
                    </div>
                    <div className="profile-field">
                        <label>Courses:</label>
                        <div>{isEditing ? <input type="text" name="courses" value={editedUserData.courses} onChange={handleEditChange} /> : userData.courses}</div>
                    </div>
                    <div className="profile-field">
                        <label>Contact:</label>
                        <div>{isEditing ? <input type="tel" name="contact" value={editedUserData.contact} onChange={handleEditChange} /> : userData.contact}</div>
                    </div>
                    <div className="profile-field">
                        <label>Interest Area:</label>
                        <div>{isEditing ? <input type="text" name="interestArea" value={editedUserData.interestArea} onChange={handleEditChange} /> : userData.interestArea}</div>
                    </div>
                </div>

                {isEditing ? (
                    <button className="save-btn" onClick={saveChanges}>Save Changes</button>
                ) : (
                    <button className="edit-btn" onClick={toggleEditing}>Edit Profile</button>
                )}
            </div>
        </div>
    );
}

export default MyAccount;


// import React, { useState } from 'react';
// import NavBar from '../components/NavBar';

// function MyAccount() {
//     // Sample user data (replace this with actual user data from your backend)
//     const userData = {
//         username: 'john_doe',
//         email: 'john.doe@example.com',
//         firstName: 'John',
//         lastName: 'Doe',
//         role: 'Student',
//         department: 'Computer Science',
//         courses: 'CS101, CS202',
//         contact: '123-456-7890',
//         interestArea: 'Web Development',
//     };

//     // State for editing mode
//     const [isEditing, setIsEditing] = useState(false);

//     // State for edited user data
//     const [editedUserData, setEditedUserData] = useState({ ...userData });

//     // Toggle editing mode
//     const toggleEditing = () => {
//         setIsEditing(!isEditing);
//     };

//     // Handle input changes in edit mode
//     const handleEditChange = (event) => {
//         const { name, value } = event.target;
//         setEditedUserData((prevData) => ({ ...prevData, [name]: value }));
//     };

//     // Save changes in edit mode
//     const saveChanges = () => {
//         // Save changes to your backend (you can make a fetch request here)

//         // For this example, let's update the userData directly
//         Object.assign(userData, editedUserData);

//         // Exit editing mode
//         setIsEditing(false);
//     };

//     return (
//         <div>
//             <NavBar />
//             <br />
//             <h2>My Account</h2>

//             {/* Display user information */}
//             <div>
//                 <label>Username:</label>
//                 <div>{userData.username}</div>
//                 <label>Email:</label>
//                 <div>{userData.email}</div>
//                 <label>First Name:</label>
//                 <div>{userData.firstName}</div>
//                 <label>Last Name:</label>
//                 <div>{userData.lastName}</div>
//                 <label>Role:</label>
//                 <div>{userData.role}</div>
//                 <label>Department:</label>
//                 <div>{userData.department}</div>
//                 <label>Courses:</label>
//                 <div>{userData.courses}</div>
//                 <label>Contact:</label>
//                 <div>{userData.contact}</div>
//                 <label>Interest Area:</label>
//                 <div>{userData.interestArea}</div>
//             </div>

//             {/* Toggle editing button */}
//             <button onClick={toggleEditing}>{isEditing ? 'Cancel Editing' : 'Edit Profile'}</button>

//             {/* Save changes button (visible only in edit mode) */}
//             {isEditing && <button onClick={saveChanges}>Save Changes</button>}
//         </div>
//     );
// }

// export default MyAccount;
