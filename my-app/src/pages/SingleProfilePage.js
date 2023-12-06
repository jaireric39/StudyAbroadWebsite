// // // // import React, { useState, useEffect } from 'react';
// // // // import { useParams } from 'react-router-dom';
// // // // import NavBar from '../components/NavBar';

// // // // function SingleProfilePage() {
// // // //     const [profile, setProfile] = useState(null);
// // // //     const { id } = useParams();

// // // //     useEffect(() => {
// // // //         fetch(`/api/profiles/${id}`)
// // // //             .then(response => response.json())
// // // //             .then(data => {
// // // //                 setProfile(data.profiles);
// // // //             });
// // // //     }, [id]);

// // // //     return (
// // // //         <div>
// // // //             <NavBar />
// // // //             <div className="container mt-4">
// // // //                 {profile && (
// // // //                     <div>
// // // //                         <h2>{profile.FirstName} {profile.LastName}'s Profile</h2>
// // // //                         <div>
// // // //                             <p><strong>Email:</strong> {profile.Email}</p>
// // // //                             <p><strong>Password:</strong> ********</p>
// // // //                             <p><strong>Last Name:</strong> {profile.LastName}</p>
// // // //                             <p><strong>First Name:</strong> {profile.FirstName}</p>
// // // //                             <p><strong>Role:</strong> {profile.Role}</p>
// // // //                             <p><strong>Department:</strong> {profile.Department}</p>
// // // //                             <p><strong>Courses:</strong> {profile.Courses}</p>
// // // //                             <p><strong>Contact:</strong> {profile.Contact}</p>
// // // //                             <p><strong>Interest Area:</strong> {profile.InterestArea}</p>
// // // //                         </div>
// // // //                     </div>
// // // //                 )}
// // // //             </div>
// // // //         </div>
// // // //     );
// // // // }

// // // // export default SingleProfilePage;


// // // import React, { useState, useEffect } from 'react';
// // // import { useParams } from 'react-router-dom';
// // // import NavBar from '../components/NavBar';
// // // import ProfileContent from '../components/ProfileContent';  // Assuming you have a ProfileContent component
// // // // import DeleteProfileButton from '../components/DeleteProfileButton';

// // // function SingleProfilePage() {
// // //     const [profile, setProfile] = useState(null);
// // //     const [editedUserData, setEditedUserData] = useState({});  // Add this line

// // //     const [isEditing, setIsEditing] = useState(false);

// // //     const toggleEditing = () => {
// // //         setIsEditing(!isEditing);
// // //     };

// // //     const handleEditChange = (event) => {
// // //         const { name, value } = event.target;
// // //         setEditedUserData((prevData) => ({ ...prevData, [name]: value }));
// // //     };

// // //     const saveChanges = (event) => {
// // //         event.preventDefault();
    
// // //         console.log('Submitting the following data:', editedUserData);
    
// // //         fetch(`/api/profiles/${userData.userId}`, {
// // //             method: 'PUT',
// // //             headers: {
// // //                 'Content-Type': 'application/json',
// // //             },
// // //             body: JSON.stringify(editedUserData),
// // //         })
// // //             .then((response) => response.json())
// // //             .then((data) => console.log(data))
// // //             .catch((error) => console.error('Error:', error));
    
// // //         setIsEditing(false);
// // //     };

// // //     const { id } = useParams();

// // //     useEffect(() => {
// // //         console.log("hit endpt");
// // //         fetch(`/api/profiles/${id}`)
            
// // //             .then(response => response.json())
// // //             .then(data => setProfile(data.profile))
// // //             .catch(error => console.error('Error:', error));
// // //     }, [id]);

// // //     const updateProfileContent = (event) => {
// // //         event.preventDefault();
    
// // //         console.log('Submitting the following data:', editedUserData);
    
// // //         fetch(`/api/profiles/${id}`, {
// // //             method: 'PUT',
// // //             headers: {
// // //                 'Content-Type': 'application/json',
// // //             },
// // //             body: JSON.stringify(editedUserData),
// // //         })
// // //             .then((response) => response.json())
// // //             .then((data) => console.log(data))
// // //             .catch((error) => console.error('Error:', error));
// // //     };
    

// // //     return (
// // //         <div>
// // //             <NavBar />
// // //             <div className="container mt-4">
// // //                 {profile && (
// // //                     <div>
// // //                         <h2>{profile.FirstName} {profile.LastName}'s Profile</h2>
// // //                         <ProfileContent profile={profile} onUpdate={updateProfileContent} />
// // //                         {/* Other profile details can be displayed here */}
// // //                     </div>
// // //                 )}
// // //                 {/* <DeleteProfileButton profileId={id} /> */}
// // //             </div>
// // //         </div>
// // //     );
// // // }

// // // export default SingleProfilePage;

// // import React, { useState, useEffect } from 'react';
// // import { useParams } from 'react-router-dom';
// // import NavBar from '../components/NavBar';

// // function SingleProfilePage() {
// //     const [profile, setProfile] = useState(null);
// //     const [editMode, setEditMode] = useState(false);
// //     const [editedProfile, setEditedProfile] = useState({});
// //     const { id } = useParams();

// //     useEffect(() => {
// //         fetch(`/api/profiles/${id}`)
// //             .then(response => response.json())
// //             .then(data => {
// //                 setProfile(data.profile);
// //                 setEditedProfile(data.profile); // Initialize editedProfile with the fetched profile
// //             })
// //             .catch(error => console.error('Error:', error));
// //     }, [id]);

// //     const handleEditChange = (event) => {
// //         const { name, value } = event.target;
// //         setEditedProfile(prevData => ({ ...prevData, [name]: value }));
// //     };

// //     const toggleEditMode = () => {
// //         setEditMode(!editMode);
// //     };

// //     const saveChanges = () => {
// //         // Make a PUT request to update the profile
// //         fetch(`/api/profiles/${id}`, {
// //             method: 'PUT',
// //             headers: {
// //                 'Content-Type': 'application/json',
// //             },
// //             body: JSON.stringify(editedProfile),
// //         })
// //             .then(response => response.json())
// //             .then(data => {
// //                 setProfile(data.updatedProfile); // Update the displayed profile with the updated data
// //                 setEditMode(false); // Exit edit mode
// //             })
// //             .catch(error => console.error('Error:', error));
// //     };

// //     return (
// //         <div>
// //             <NavBar />
// //             <div className="container mt-4">
// //                 {profile && (
// //                     <div>
// //                         <h2>{profile.FirstName} {profile.LastName}'s Profile</h2>
// //                         {editMode ? (
// //                             <div>
// //                                 {/* Display input fields for each piece of information */}
// //                                 <input type="text" name="Email" value={editedProfile.Email} onChange={handleEditChange} />
// //                                 {/* Add similar input fields for other properties */}
// //                                 <button onClick={saveChanges}>Save Changes</button>
// //                             </div>
// //                         ) : (
// //                             <div>
// //                                 <p><strong>Email:</strong> {profile.Email}</p>
// //                                 <p><strong>Password:</strong> ********</p>
// //                                 <p><strong>Last Name:</strong> {profile.LastName}</p>
// //                                 <p><strong>First Name:</strong> {profile.FirstName}</p>
// //                                 <p><strong>Role:</strong> {profile.Role}</p>
// //                                 <p><strong>Department:</strong> {profile.Department}</p>
// //                                 <p><strong>Courses:</strong> {profile.Courses}</p>
// //                                 <p><strong>Contact:</strong> {profile.Contact}</p>
// //                                 <p><strong>Interest Area:</strong> {profile.InterestArea}</p>
// //                                 <button onClick={toggleEditMode}>Edit Profile</button>
// //                             </div>
// //                         )}
// //                     </div>
// //                 )}
// //             </div>
// //         </div>
// //     );
// // }

// // export default SingleProfilePage;


// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import NavBar from '../components/NavBar';

// function SingleProfilePage() {
//     const [profile, setProfile] = useState(null);
//     const [editMode, setEditMode] = useState(false);
//     const [editedProfile, setEditedProfile] = useState({});
//     const { id } = useParams();

//     useEffect(() => {
//         fetch(`/api/profiles/${id}`)
//             .then(response => response.json())
//             .then(data => {
//                 setProfile(data.profile);
//                 setEditedProfile(data.profile); // Initialize editedProfile with the fetched profile
//             })
//             .catch(error => console.error('Error:', error));
//     }, [id]);

//     const toggleEditMode = () => {
//         setEditMode(!editMode);
//     };

//     const handleEditChange = (event) => {
//         const { name, value } = event.target;
//         setEditedProfile(prevData => ({ ...prevData, [name]: value }));
//     };

//     const saveChanges = () => {
//         // Make a PUT request to update the profile
//         fetch(`/api/profiles/${id}`, {
//             method: 'PUT',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(editedProfile),
//         })
//             .then(response => response.json())
//             .then(data => {
//                 setProfile(data.updatedProfile); // Update the displayed profile with the updated data
//                 setEditMode(false); // Exit edit mode
//             })
//             .catch(error => console.error('Error:', error));
//     };

//     return (
//         <div>
//             <NavBar />
//             <div className="container mt-4">
//                 {profile && (
//                     <div>
//                         <h2>{profile.FirstName} {profile.LastName}'s Profile</h2>
//                         {editMode ? (
//                             <div>
//                                 {/* Display input fields for each piece of information */}
//                                 <input type="text" name="Email" className="form-control" value={editedProfile.Email} onChange={handleEditChange} />
//                                 {/* Add similar input fields for other properties */}
//                                 <button className="btn btn-primary" onClick={saveChanges}>Save Changes</button>
//                             </div>
//                         ) : (
//                             <div>
//                                 {/* Display profile information */}
//                                 <p><strong>Email:</strong> {profile.Email}</p>
//                                 <p><strong>Password:</strong> ********</p>
//                                 <p><strong>Last Name:</strong> {profile.LastName}</p>
//                                 <p><strong>First Name:</strong> {profile.FirstName}</p>
//                                 <p><strong>Role:</strong> {profile.Role}</p>
//                                 <p><strong>Department:</strong> {profile.Department}</p>
//                                 <p><strong>Courses:</strong> {profile.Courses}</p>
//                                 <p><strong>Contact:</strong> {profile.Contact}</p>
//                                 <p><strong>Interest Area:</strong> {profile.InterestArea}</p>
//                                 <button className="btn btn-secondary" onClick={toggleEditMode}>Edit Profile</button>
//                             </div>
//                         )}
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default SingleProfilePage;
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';

function SingleProfilePage() {
    const [profile, setProfile] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [editedProfile, setEditedProfile] = useState({});
    const { id } = useParams();

    useEffect(() => {
        fetch(`/api/profiles/${id}`)
            .then(response => response.json())
            .then(data => {
                setProfile(data.profile);
                setEditedProfile(data.profile); // Initialize editedProfile with the fetched profile
            })
            .catch(error => console.error('Error:', error));
    }, [id]);

    const toggleEditMode = () => {
        setEditMode(!editMode);
    };

    const handleEditChange = (event) => {
        const { name, value } = event.target;
        setEditedProfile(prevData => ({ ...prevData, [name]: value }));
    };

    const saveChanges = () => {
        // Make a PUT request to update the profile
        fetch(`/api/profiles/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(editedProfile),
        })
            .then(response => response.json())
            .then(data => {
                setProfile(data.updatedProfile); // Update the displayed profile with the updated data
                setEditMode(false); // Exit edit mode
            })
            .catch(error => console.error('Error:', error));
    };

    return (
        <div>
            <NavBar />
            <div className="container mt-4">
                {profile && (
                    <div>
                        <h2>{profile.FirstName} {profile.LastName}'s Profile</h2>
                        {editMode ? (
                            <div>
                                {/* Display input fields for each piece of information */}
                                <input type="text" name="Email" className="form-control" value={editedProfile.Email} onChange={handleEditChange} />
                                <input type="password" name="Password" className="form-control" value={editedProfile.Password} onChange={handleEditChange} />
                                <input type="text" name="FirstName" className="form-control" value={editedProfile.FirstName} onChange={handleEditChange} />
                                <input type="text" name="LastName" className="form-control" value={editedProfile.LastName} onChange={handleEditChange} />
                                <input type="text" name="Role" className="form-control" value={editedProfile.Role} onChange={handleEditChange} />
                                <input type="text" name="Department" className="form-control" value={editedProfile.Department} onChange={handleEditChange} />
                                <input type="text" name="Courses" className="form-control" value={editedProfile.Courses} onChange={handleEditChange} />
                                <input type="text" name="Contact" className="form-control" value={editedProfile.Contact} onChange={handleEditChange} />
                                <input type="text" name="InterestArea" className="form-control" value={editedProfile.InterestArea} onChange={handleEditChange} />
                                <button className="btn btn-primary" onClick={saveChanges}>Save Changes</button>
                            </div>
                        ) : (
                            <div>
                                {/* Display profile information */}
                                <p><strong>Email:</strong> {profile.Email}</p>
                                <p><strong>Password:</strong> ********</p>
                                <p><strong>Last Name:</strong> {profile.LastName}</p>
                                <p><strong>First Name:</strong> {profile.FirstName}</p>
                                <p><strong>Role:</strong> {profile.Role}</p>
                                <p><strong>Department:</strong> {profile.Department}</p>
                                <p><strong>Courses:</strong> {profile.Courses}</p>
                                <p><strong>Contact:</strong> {profile.Contact}</p>
                                <p><strong>Interest Area:</strong> {profile.InterestArea}</p>
                                <button className="btn btn-secondary" onClick={toggleEditMode}>Edit Profile</button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default SingleProfilePage;

